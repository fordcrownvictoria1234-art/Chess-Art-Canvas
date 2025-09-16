let CHESS_TABLE_OBSERVER = null;
let DIALOG_CONTENT_GAME_SETUP_OBSERVER = null;

function chess_table_pieces_changed_handler ( MUTATION_LIST, OBSERVER ) 
{
	check_for_done_chess_piece_movements( MUTATION_LIST );
};

async function start_observing_chess_table_pieces_changes () 
{
	await delay_condition
	(
		() => 
		{
			if ( document.querySelector("rm6") && document.querySelector("rm6") != null ) 
			{
				return true;
			};
		},
		10,
		800
	);

	const OBSERVER_TARGET = document.querySelector("rm6");

	if ( !OBSERVER_TARGET || OBSERVER_TARGET == null )
	{
		console.log("Chess Board Observer stopped, target element to observe not present.")
		return false;
	};

	const OBSERVER_OPTIONS = 
	{
		"childList" : true,
		"subtree" : true
	};
	CHESS_TABLE_OBSERVER = new MutationObserver( chess_table_pieces_changed_handler );
	CHESS_TABLE_OBSERVER.observe( OBSERVER_TARGET, OBSERVER_OPTIONS );
};

function stop_observing_chess_table_pieces_changes () 
{
	CHESS_TABLE_OBSERVER.disconnect();
};

async function check_for_done_chess_piece_movements ( MUTATION_LIST ) 
{
	try 
	{
		const RANDOM_TILE_REVEAL_OPTION = (await get_storage( "OPTIONS" )).OPTIONS.random_tile_reveal.value.active;
		const CHESS_PIECES_TAGNAME_TO_TRACK = ["kwdb", "l4x"];
		const TARGET_MUTATION_RECORD = Object.values( MUTATION_LIST ).filter( a => a.addedNodes[0] != undefined && CHESS_PIECES_TAGNAME_TO_TRACK.join(",").includes( a.addedNodes[0].tagName.toLowerCase() ) == true )[0];

		if ( TARGET_MUTATION_RECORD && TARGET_MUTATION_RECORD != null ) 
			console.log(`Chess piece moved: ${ TARGET_MUTATION_RECORD.addedNodes[0].innerText.trim() }`)
			PUZZLE.reveal_tile( RANDOM_TILE_REVEAL_OPTION );	
	} 
	catch ( ERROR ) 
	{
		console.log( ERROR );
		stop_observing_chess_table_pieces_changes();
	}
};


function dialog_content_game_setup_changed_handler ( MUTATION_LIST, OBSERVER ) 
{
	look_for_dialog_content_game_setup( MUTATION_LIST );
};

function start_observing_for_dialog_content_game_setup () 
{
	const OBSERVER_TARGET = document.body;

	if ( !OBSERVER_TARGET || OBSERVER_TARGET == null )
	{
		console.log("Observing for dialog content game setup stopped, target element to observe not present.")
		return false;
	};

	const OBSERVER_OPTIONS = 
	{
		"childList" : true,
		"subtree" : true
	};
	DIALOG_CONTENT_GAME_SETUP_OBSERVER = new MutationObserver( dialog_content_game_setup_changed_handler );
	DIALOG_CONTENT_GAME_SETUP_OBSERVER.observe( OBSERVER_TARGET, OBSERVER_OPTIONS );
};

function stop_observing_for_dialog_content_game_setup () 
{
	DIALOG_CONTENT_GAME_SETUP_OBSERVER.disconnect();
};

function look_for_dialog_content_game_setup ( MUTATION_LIST ) 
{
	try 
	{
		const DIALOG_CONTENT_GAME_SETUP = ["dialog-content game-setup"];
		const TARGET_MUTATION_RECORD = Object.values( MUTATION_LIST ).filter
		( 
			( a ) => 
			{
				const MATCH = a.addedNodes[0] 
								&& (
										a.addedNodes[0].className == DIALOG_CONTENT_GAME_SETUP 
										|| (a.addedNodes[0].tagName && a.addedNodes[0].querySelector(`[class="${ DIALOG_CONTENT_GAME_SETUP }"]`) != null)
									);
			
				return MATCH;
			} 
		)[0];

		if ( TARGET_MUTATION_RECORD && TARGET_MUTATION_RECORD != null ) 
			console.log(`Dialog content game setup modal appended. MODAL TEXT CONTENT: ${ TARGET_MUTATION_RECORD.addedNodes[0].innerText.trim() }`),
			console.log( TARGET_MUTATION_RECORD ),
			stop_observing_for_dialog_content_game_setup(),
			start_buffer_ai_images_for_lichess_play();
	} 
	catch ( ERROR ) 
	{
		console.log( ERROR );
		stop_observing_for_dialog_content_game_setup();
	}
};

async function get_ai_image_for_puzzle () 
{
	show_buffering_images_splash_Screen();
	let STORAGE_INFO = await get_storage( ["perchance_data", "OPTIONS", "PERCHANCE_API_USE_CREDENTIALS", "last_ai_image_prompt_input"] );
	const PROMPT_DATA = { "description" : STORAGE_INFO["last_ai_image_prompt_input"], "negative" : "" };
	const PROMPT = GLOBALS.AI_IMAGE_STYLES[STORAGE_INFO["OPTIONS"].ai_image_style.value]( PROMPT_DATA ).prompt;
	const NEGATIVE_PROMPT = "";
	let THREAD_ID = null;

	if ( parseFloat(STORAGE_INFO["perchance_data"].last_thread_used) >= parseFloat(STORAGE_INFO["perchance_data"].thread_limit) ) 
	{
		STORAGE_INFO["perchance_data"].last_thread_used = 0;
		set_storage( { "perchance_data" : STORAGE_INFO["perchance_data"] } );
		THREAD_ID = parseFloat(STORAGE_INFO["perchance_data"].last_thread_used);
	}
	else 
	{
		STORAGE_INFO["perchance_data"].last_thread_used = parseFloat(STORAGE_INFO["perchance_data"].last_thread_used) + 1;
		set_storage( { "perchance_data" : STORAGE_INFO["perchance_data"] } );	
		THREAD_ID = parseFloat(STORAGE_INFO["perchance_data"].last_thread_used);
	};

	const AI_IMAGE_DATA = JSON.parse((await message_to_background( 
		"GENERATE_IMAGE", 
		{ 
			"PROMPT" : PROMPT, 
			"NEGATIVE__PROMPT" : NEGATIVE_PROMPT, 
			"WINDOW_THREAD" : THREAD_ID, 
			"SHOW_STATUS_ALERT_CONTEXT" : "PAGE_CONTEXT",
			"PERCHANCE_API_USE_CREDENTIALS" : STORAGE_INFO["PERCHANCE_API_USE_CREDENTIALS"] 
		} 
	)));

	hide_buffering_images_splash_Screen();

	switch ( AI_IMAGE_DATA.success ) 
	{
		case true:
			try 
			{
				console.log( AI_IMAGE_DATA );

				const SAVED_IMAGE_DATA = await save_displayed_image( AI_IMAGE_DATA );

				return SAVED_IMAGE_DATA;
			} 
			catch( ERROR ) 
			{
				console.log( ERROR.message );

				status_header.set_text ( ERROR.message );
				show_element( status_header.element );
				change_element_background( status_header.element, "red" );
			}
			break;

		case false:
			alert("There was an error, getting AI image, Verify Token in popup and retry after completed.")
			break;

		default:
			break;
	};
};

async function start_buffer_ai_images_for_lichess_play() 
{
	show_buffering_images_splash_Screen();
	const BUFFERING_IMAGE_DATA = await get_ai_image_for_puzzle();
	hide_buffering_images_splash_Screen();

	return BUFFERING_RESULT;
};

async function save_displayed_image ( IMAGE_URL ) 
{
	const STORAGE_INFO = await get_storage([ "displayed_ai_iamges" ]);
	const ID = Date.now();

	STORAGE_INFO["displayed_ai_iamges"] = {};
	STORAGE_INFO["displayed_ai_iamges"][ ID ] = 
	{
		"url" : IMAGE_URL.url,
		"base64" : IMAGE_URL.base64,
		"blob" : IMAGE_URL.blob,
		"id" : ID
	};

	await set_storage( 
		{ 
			"displayed_ai_iamges" : STORAGE_INFO["displayed_ai_iamges"]
		} 
	);

	return STORAGE_INFO["displayed_ai_iamges"][ ID ];
};