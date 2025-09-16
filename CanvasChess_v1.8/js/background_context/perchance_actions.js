const AI_IMAGE_GENERATION_FAILED_ATTEMPS_LIMIT = 4;
let AI_IMAGE_GENERATION_FAILED_ATTEMPS = 1;

async function generate_image ( PROMPT, NEGATIVE__PROMPT="", WINDOW_THREAD=1, SHOW_STATUS_ALERT_CONTEXT="POPUP_CONTEXT", INCLUDE_CREDENTIALS=false, TOKEN ) 
{
	console.log("Generating Image.");
	show_status_header_alert( 
		{ 
			"text" : "Generating Image.", 
			"status_color" : "purple" 
		}, 
		SHOW_STATUS_ALERT_CONTEXT 
	);

	try 
	{
		const SETTINGS = (await get_storage("OPTIONS")).OPTIONS;
		const PERCHANCE_DATA = (await get_storage("perchance_data")).perchance_data;

		const PERCHANCE_USER_ID = await exec_perchance_generate_user_id( 
			WINDOW_THREAD, 
			INCLUDE_CREDENTIALS, 
			SHOW_STATUS_ALERT_CONTEXT, 
			TOKEN 
		);

		const PERCHANCE_AD_CODE = await exec_perchance_get_access_code_for_ad_powered_stuff( 
			INCLUDE_CREDENTIALS, 
			SHOW_STATUS_ALERT_CONTEXT 
		);

		const REQUEST_ID = Math.random(); 
		const CACHED_BUST = Math.random();
		const PROMPT_TEXT = PROMPT;
		const NEGATIVE_PROMPT = NEGATIVE__PROMPT; 
		const SEED = -1; 
		const RESOLUTION = SETTINGS.ai_image_resolution.value; //"512x512, 512x768 and 768x512"
		const GUIDANCE_SCALE = 7;  
		const CHANNEL = "ai-pixel-art-generator"; 
		const SUB_CHANNEL = "public";

		/*
			XHR THAT CALLS API TO GENERATE AI IMAGE:
		*/

		const XHR = await perchance_generate_image
		( 
			PERCHANCE_USER_ID, 
			PERCHANCE_AD_CODE, 
			REQUEST_ID, 
			CACHED_BUST, 
			PROMPT_TEXT, 
			SEED, 
			RESOLUTION, 
			GUIDANCE_SCALE, 
			NEGATIVE_PROMPT, 
			CHANNEL, 
			SUB_CHANNEL,
			INCLUDE_CREDENTIALS
		);	

		if ( XHR.status >= 200 && XHR.status < 399 ) 
		{
			const DATA = JSON.parse(XHR.response);	

			switch ( DATA.status ) 
			{
				case "success":
					show_status_header_alert( 
						{ 
							"text" : "AI Image generated.", 
							"status_color" : "green" 
						}, 
						SHOW_STATUS_ALERT_CONTEXT 
					);

					const IMAGE = 
					{
						"success" : true,
						"url" : `https://image-generation.perchance.org/api/downloadTemporaryImage?imageId=${ DATA.imageId }`,
						"data" : DATA
					}
					return IMAGE;
				default:
					console.log("Error Generating Image.");
					console.log(DATA.status);
					console.log(DATA.message);

					show_status_header_alert( 
						{ 
							"text" : `Error Generating Image. \n${ DATA.message ? DATA.message : "" }`, 
							"status_color" : "red" 
						}, 
						SHOW_STATUS_ALERT_CONTEXT 
					);
			}
		}
		else if ( XHR.status >= 400 )
		{
			console.log("Error Generating Image.");
			console.log(XHR.status);
			console.log(XHR.response);

			show_status_header_alert( 
				{ 
					"text" : `Error Generating Image. \n${ XHR.response ? XHR.response : "" }`, 
					"status_color" : "red" 
				}, 
				SHOW_STATUS_ALERT_CONTEXT 
			);
		}
		else 
		{
			console.log("Error Generating Image.");
			console.log(XHR.status);
			console.log(XHR.response);

			show_status_header_alert( 
				{ 
					"text" : `Error Generating Image. \n${ XHR.response ? XHR.response : "" }`, 
					"status_color" : "red" 
				}, 
				SHOW_STATUS_ALERT_CONTEXT 
			);
		};		

		return { "success" : false };
	} 
	catch( ERROR ) 
	{
		console.log("Error Generating Image.");
		console.log(ERROR.message);

		show_status_header_alert( 
			{ 
				"text" : `Error Generating Image. \n${ ERROR.message }`, 
				"status_color" : "red" 
			}, 
			SHOW_STATUS_ALERT_CONTEXT 
		);

		return { "success" : false };
	};
};

function ATTEMPT_GENERATE_IMAGE ( PROMPT, NEGATIVE__PROMPT="", WINDOW_THREAD=1, SHOW_STATUS_ALERT_CONTEXT="POPUP_CONTEXT", INCLUDE_CREDENTIALS=false, TOKEN ) 
{
	return new Promise
	(
		async ( RESOLVE, REJECT ) => 
		{
			const GENERATED_IMAGE = await generate_image( 
				PROMPT, 
				NEGATIVE__PROMPT, 
				WINDOW_THREAD,  
				SHOW_STATUS_ALERT_CONTEXT, 
				INCLUDE_CREDENTIALS,
				TOKEN 
			);

			if ( GENERATED_IMAGE.success == true ) 
			{
				RESOLVE( GENERATED_IMAGE );
			}
			else if ( GENERATED_IMAGE.success == false ) 
			{
				show_status_header_alert( 
					{ 
						"text" : `ATTEMPTING IMAGE GENERATION AGAIN... TRY: ${ AI_IMAGE_GENERATION_FAILED_ATTEMPS }`, 
						"status_color" : "saddlebrown" 
					}, 
					SHOW_STATUS_ALERT_CONTEXT 
				);
				await delay( 650 );

				const PERCHANCE_API_USE_CREDENTIALS_CONF = await SWITCH_PERCHANCE_API_USE_CREDENTIALS_CONF();
				//console.log( PERCHANCE_API_USE_CREDENTIALS_CONF );

				show_status_header_alert( 
					{ 
						"text" : `ATTEMPTING IMAGE GENERATION AGAIN.., TRY: ${ AI_IMAGE_GENERATION_FAILED_ATTEMPS } \n Api Credentials switched..`, 
						"status_color" : "saddlebrown" 
					}, 
					SHOW_STATUS_ALERT_CONTEXT 
				);
				await delay( 650 );

				if ( AI_IMAGE_GENERATION_FAILED_ATTEMPS < AI_IMAGE_GENERATION_FAILED_ATTEMPS_LIMIT ) 
				{
					AI_IMAGE_GENERATION_FAILED_ATTEMPS += 1;

					const GENERATED_IMAGE_ATTEMPTED = await ATTEMPT_GENERATE_IMAGE( PROMPT, NEGATIVE__PROMPT, WINDOW_THREAD, SHOW_STATUS_ALERT_CONTEXT, PERCHANCE_API_USE_CREDENTIALS_CONF, TOKEN );				
				
					RESOLVE( GENERATED_IMAGE_ATTEMPTED );
				}
				else
				{
					AI_IMAGE_GENERATION_FAILED_ATTEMPS = 1;

					console.log(`AI Image generation attemps failed, attempted: ${ AI_IMAGE_GENERATION_FAILED_ATTEMPS_LIMIT }`);
					show_status_header_alert( 
						{ 
							"text" : `AI Image generation attemps failed, attempted: ${ AI_IMAGE_GENERATION_FAILED_ATTEMPS_LIMIT }`, 
							"status_color" : "red" 
						}, 
						SHOW_STATUS_ALERT_CONTEXT 
					);

					RESOLVE( { "success" : false } );
				};
			};
		}
	);
};

async function exec_perchance_generate_user_id ( WINDOW_THREAD=1, INCLUDE_CREDENTIALS=false, SHOW_STATUS_ALERT_CONTEXT, TOKEN ) 
{	
	console.log("Getting Perchance User ID");
	show_status_header_alert( 
		{ 
			"text" : "Getting Perchance User ID.", 
			"status_color" : "purple" 
		},
		SHOW_STATUS_ALERT_CONTEXT 
	);

	try 
	{
		const CACHED_BUST = Math.random();
		const XHR = await perchance_api_verify_user( WINDOW_THREAD, CACHED_BUST, INCLUDE_CREDENTIALS, TOKEN );

		if ( XHR.status >= 200 && XHR.status < 399 ) 
		{
			show_status_header_alert( 
				{ 
					"text" : "Perchance User ID gotten..", 
					"status_color" : "purple" 
				},
				SHOW_STATUS_ALERT_CONTEXT 
			);

			const DATA = JSON.parse(XHR.response);	

			return DATA.userKey;
		}
		else if ( XHR.status >= 400 )
		{
			console.log("Error getting Perchance user ID.");
			console.log(XHR.status);
			console.log(XHR.response);

			show_status_header_alert( 
				{ 
					"text" : `Error getting Perchance user ID. \n${ XHR.response ? XHR.response : "" }`, 
					"status_color" : "red" 
				},
				SHOW_STATUS_ALERT_CONTEXT 
			);
		}
		else 
		{
			console.log("Error getting Perchance user ID.");
			console.log(XHR.status);
			console.log(XHR.response);

			show_status_header_alert( 
				{ 
					"text" : `Error getting Perchance user ID. \n${ XHR.response ? XHR.response : "" }`, 
					"status_color" : "red" 
				},
				SHOW_STATUS_ALERT_CONTEXT 
			);
		};		
	} 
	catch ( ERROR ) 
	{
		console.log("Error getting Perchance user ID.");
		console.log(ERROR.message);

		show_status_header_alert( 
			{ 
				"text" : `Error getting Perchance user ID. \n${ ERROR.message }`, 
				"status_color" : "red" 
			},
			SHOW_STATUS_ALERT_CONTEXT 
		);
	};

	return null;
};

async function exec_perchance_get_access_code_for_ad_powered_stuff( INCLUDE_CREDENTIALS=false, SHOW_STATUS_ALERT_CONTEXT ) 
{	
	console.log("Getting Perchance Ad Code");
	show_status_header_alert( 
		{ 
			"text" : "Getting Perchance Ad Code", 
			"status_color" : "purple" 
		},
		SHOW_STATUS_ALERT_CONTEXT 
	);

	try 
	{
		const CACHED_BUST = Math.round(Date.now()/(1000*60*10));
		const XHR = await get_access_code_for_ad_powered_stuff( CACHED_BUST, INCLUDE_CREDENTIALS );

		if ( XHR.status >= 200 && XHR.status < 399 ) 
		{
			show_status_header_alert( 
				{ 
					"text" : "Perchance Ad Code gotten..", 
					"status_color" : "purple" 
				},
				SHOW_STATUS_ALERT_CONTEXT 
			);

			return XHR.response.trim();
		}
		else if ( XHR.status >= 400 )
		{
			console.log("Error getting Perchance Ad Code.");
			console.log(XHR.status);
			console.log(XHR.response);

			show_status_header_alert( 
				{ 
					"text" : `Error getting Perchance Ad Code. \n${ XHR.response ? XHR.response : "" }`, 
					"status_color" : "red" 
				}, 
				SHOW_STATUS_ALERT_CONTEXT 
			);
		}
		else 
		{
			console.log("Error getting Perchance Ad Code.");
			console.log(XHR.status);
			console.log(XHR.response);

			show_status_header_alert( 
				{ 
					"text" : `Error getting Perchance Ad Code. \n${ XHR.response ? XHR.response : "" }`, 
					"status_color" : "red" 
				},
				SHOW_STATUS_ALERT_CONTEXT 
			);
		};		
	} 
	catch ( ERROR ) 
	{
		console.log("Error getting Perchance Ad Code.");
		console.log(ERROR.message);

		show_status_header_alert( 
			{ 
				"text" : `Error getting Perchance Ad Code. \n${ ERROR.message }`, 
				"status_color" : "red" 
			},
			SHOW_STATUS_ALERT_CONTEXT 
		);
	};

	return null;
};

async function SWITCH_PERCHANCE_API_USE_CREDENTIALS_CONF () 
{
	const PERCHANCE_API_USE_CREDENTIALS_CONF = (await get_storage( "PERCHANCE_API_USE_CREDENTIALS" )).PERCHANCE_API_USE_CREDENTIALS;
	let NEW_VAL = null;

	switch ( PERCHANCE_API_USE_CREDENTIALS_CONF ) 
	{
		case true:
			await set_storage( { "PERCHANCE_API_USE_CREDENTIALS" : false } );
			NEW_VAL = false;
			break;

		case false:
			await set_storage( { "PERCHANCE_API_USE_CREDENTIALS" : true } );
			NEW_VAL = true;
			break;

		default:
			//console.log( PERCHANCE_API_USE_CREDENTIALS_CONF );
			break;
	};

	return NEW_VAL;
};

let LAST_STATUS_HEADER_ALER_TEXT = "";
async function show_status_header_alert ( MESSAGE_DATA, SHOW_STATUS_ALERT_CONTEXT="POPUP_CONTEXT" ) 
{
	// i.e MESSAGE_DATA => { "text" : `YOUR TEXT GOES HERE`, "status_color" : "red" }
	
	/* --- STSTUS HEADER ALERTS -- */


	if ( SHOW_STATUS_ALERT_CONTEXT == "POPUP_CONTEXT" ) 
	{
		message_to_popup( "SHOW_STATUS_HEADER", MESSAGE_DATA );
	}
	else if ( SHOW_STATUS_ALERT_CONTEXT == "PAGE_CONTEXT" ) 
	{
		const ACTIVE_TAB = await query_tabs({ "active" : true, "currentWindow" : true });
		message_to_contentscript ( "SHOW_STATUS_HEADER", MESSAGE_DATA, ACTIVE_TAB[0].id );
	};

	LAST_STATUS_HEADER_ALER_TEXT = MESSAGE_DATA.text;
	/* ----- */
};