const SHADOW_ELEMENT = document.createElement(`shadow-element-${ chrome.runtime.id }-main`); 
const SHADOW_DOM = SHADOW_ELEMENT.attachShadow( { "mode" : "open" } );
const LINK = document.createElement("link"); LINK.rel = "stylesheet"; LINK.type = "text/css"; LINK.href = chrome.runtime.getURL("/css/page_context/page.css"); 
const LINK_3 = document.createElement("link"); LINK_3.rel = "stylesheet"; LINK_3.type = "text/css"; LINK_3.href = chrome.runtime.getURL("/css/status_header.css");
const LINK_2 = document.createElement("link"); LINK_2.rel = "stylesheet"; LINK_2.type = "text/css"; LINK_2.href = chrome.runtime.getURL("/css/animations.css");

let SHADOW_DOM_embeed_popup;
const SHADOW_ELEMENT_embeed_popup = document.createElement(`shadow-element-${ chrome.runtime.id }`);

const components = 
{
	create : ( HTML, CLASSLIST=[], ATTRIBUTES={}, INNERTEXTS_DATA={} ) => 
	{
		const TAG_NAME 				= HTML.match ( /<([^\s>]+)(\s|>)+/ )[1];
		const COMPONENT_CONTAINER 	= document.createElement ( "CMPNT-CONTAINER" ); COMPONENT_CONTAINER.innerHTML = HTML;
		const COMPONENT 			= COMPONENT_CONTAINER.querySelectorAll ( TAG_NAME )[ 0 ];

		for ( let class_item of CLASSLIST ) 
		{
			COMPONENT.classList.add ( class_item );	
		};
		for ( let [attr_key, attr_val] of Object.entries ( ATTRIBUTES ) ) 
		{
			COMPONENT.setAttribute ( attr_key, attr_val );
		};
		for ( let [target_selector, innertext_val] of Object.entries ( INNERTEXTS_DATA ) ) 
		{
			COMPONENT.querySelectorAll ( `[${ target_selector }]` )[0].innerText = innertext_val;
		};

		return COMPONENT;
	}	
};

function inject_component ( COMPONENT, INJECTION_TARGET, PREPEND=false ) 
{
  	if ( PREPEND == true ) 
  	{
  		INJECTION_TARGET.prepend ( COMPONENT );
  	}
  	else 
  	{
  		INJECTION_TARGET.append ( COMPONENT );
  	};
};

async function set_listeners ( TARGET_COMPONENT, DATA_TO_INJECT={} ) 
{
	const TARGETS = TARGET_COMPONENT.querySelectorAll ( '[listener_id]' );
	const STORAGE_INFO = await get_storage ();
	const extension_state_toggle = document.querySelectorAll ( '[listener_id="extension_state"]' )[0];

	if ( extension_state_toggle ) 
	{
		extension_state_toggle.checked = STORAGE_INFO["extension_state"]["active"];	
	};

	if ( TARGET_COMPONENT && TARGET_COMPONENT.getAttribute ( "listener_id" ) ) 
	{
		const LISTENER_ID = TARGET_COMPONENT.getAttribute ( "listener_id" );
		
		if ( GLOBALS.listeners[ LISTENER_ID ] ) 
		{
			for ( let listener in GLOBALS.listeners[ LISTENER_ID ] ) 
			{
				const already_has_listeners = TARGET_COMPONENT.getAttribute ( "has_listeners" ) == "true";

				if ( already_has_listeners == false ) 
				{
					TARGET_COMPONENT.addEventListener ( 
						listener, 
						( EVENT ) => 
						{ 
							GLOBALS.listeners[ LISTENER_ID ][ listener ]( EVENT, TARGET_COMPONENT, DATA_TO_INJECT ); 
						} 
					);
				}
				else 
				{
					continue;
				};
			};

			TARGET_COMPONENT.setAttribute ( "has_listeners", "true" );
		};
	};

	for ( let target_element of Object.values ( TARGETS ) ) 
	{
		const LISTENER_ID = target_element.getAttribute ( "listener_id" );

		//add JSON data stringified to the target element:
		if ( !target_element.getAttribute ( "data" ) ) 
		{
			target_element.setAttribute ( "data", JSON.stringify( DATA_TO_INJECT ) );
		};

		//settings page context components listeners:
		if ( GLOBALS.listeners[ LISTENER_ID ] ) 
		{
			for ( let listener in GLOBALS.listeners[ LISTENER_ID ] ) 
			{
				const already_has_listeners = target_element.getAttribute ( "has_listeners" ) == "true";

				if ( already_has_listeners == false ) 
				{
					target_element.addEventListener ( 
						listener, 
						( EVENT ) => 
						{ 
							GLOBALS.listeners[ LISTENER_ID ][ listener ]( EVENT, target_element, DATA_TO_INJECT ); 
						} 
					);
				}
				else 
				{
					continue;
				};

				if ( Object.keys( GLOBALS.listeners[ LISTENER_ID ] ).indexOf( listener ) == Object.keys( GLOBALS.listeners[ LISTENER_ID ] ).length - 1 ) 
				{
					target_element.setAttribute ( "has_listeners", "true" );
				};
			};
		};

		//console.log ( `\n\n LISTENERS ADDED FOR: ${ LISTENER_ID }` )
	};

	//add JSON data stringified to the target element:
	if ( !TARGET_COMPONENT.getAttribute ( "data" ) ) 
	{
		TARGET_COMPONENT.setAttribute ( "data", JSON.stringify( DATA_TO_INJECT ) );
	};
};

async function create_settings_item_component ( STATE ) 
{
	if ( STATE["type"] ) 
	{
		const COMPONENT = components.create 
		( 
			GLOBALS.page_context.ui.components.OPTIONS_SETTINGS[ STATE["type"] ]["html"], 
			[ "fade-in" ], 
			{
				"option_id" : STATE["option_id"]
			} 
		);	

		COMPONENT.querySelectorAll ( '[id="option_title"]' )[0].innerText = STATE["title"];
		COMPONENT.querySelectorAll ( '[id="option_value"]' )[0].setAttribute ( "option_data", JSON.stringify ( STATE ) );

		for ( let item of Object.values( COMPONENT.querySelectorAll("*") ) ) 
		{
			item.setAttribute ( "option_data", JSON.stringify ( STATE ) );
		};

		if ( STATE["type"] == "input" ) 
		{
			COMPONENT.querySelectorAll ( '[id="option_value"]' )[0].setAttribute ( "listener_id", GLOBALS.page_context.ui.components.OPTIONS_SETTINGS[ STATE["type"] ]["id"] );	
			COMPONENT.querySelectorAll ( '[id="option_value"]' )[0].setAttribute ( "option_id", STATE["option_id"] );
			COMPONENT.querySelectorAll ( '[id="option_value"]' )[0].value = STATE["value"];
	
			if ( STATE["option_id"] == "delay_max" || STATE["option_id"] == "delay_min" ) 
			{
				COMPONENT.querySelectorAll ( '[id="option_value"]' )[0].value = STATE["value"] / 1000;
			};
		}
		else if ( STATE["type"] == "toggle" )
		{
			COMPONENT.querySelectorAll ( '[id="option_value"]' )[0].setAttribute ( "listener_id", GLOBALS.page_context.ui.components.OPTIONS_SETTINGS[ STATE["type"] ]["id"] );	
			COMPONENT.querySelectorAll ( '[id="option_value"]' )[0].checked = STATE["value"]["active"];
		}
		else if ( STATE["type"] == "button" )
		{
			COMPONENT.querySelectorAll ( '[id="option_value"]' )[0].setAttribute ( "listener_id", GLOBALS.page_context.ui.components.OPTIONS_SETTINGS[ STATE["type"] ]["id"] );	
			COMPONENT.querySelectorAll ( '[id="option_value"]' )[0].innerHTML = STATE["value"];
		}
		else if ( STATE["type"] == "dropdown" )
		{
			let OPTIONS_HTML = "";

			for ( let option of STATE["dropdown_options"] ) 
			{
				OPTIONS_HTML += `\n<option style="color: black;" value="${ option.value }" >${ option.name }</option>`;
			};

			COMPONENT.querySelector("select").innerHTML = OPTIONS_HTML;

			COMPONENT.querySelectorAll ( '[id="option_value"]' )[0].setAttribute ( "listener_id", GLOBALS.page_context.ui.components.OPTIONS_SETTINGS[ STATE["type"] ]["id"] );	
			COMPONENT.querySelectorAll ( '[id="option_value"]' )[0].value = STATE["value"];
		};

		set_listeners ( COMPONENT, STATE );

		return COMPONENT;
	};
};

async function update_settings_item_component () 
{
	const STORAGE_INFO 		= await get_storage ();
	const inction_trgt 		= SHADOW_DOM.querySelectorAll ( "settings-popup" )[0];
	const OPTIONS 			= STORAGE_INFO["OPTIONS"];

	inction_trgt.querySelectorAll ( "content" )[ 0 ].outerHTML = 
	`
	<content style="
	    display: flex;
	    width: 100%;
	    height: 100%;
	    flex-direction: column;
	    overflow-y : scroll;
	    padding: 6px;
    ">
   	</content>
	`

	for ( let option_value of Object.values ( OPTIONS ).filter (a=>a["type"] == "toggle").sort ((x,y)=>x["index"]-y["index"]) ) 
	{
		if ( option_value[ "option_id" ] == "extension_state" ) 
		{
			option_value["value"] = STORAGE_INFO["extension_state"];
			
			const cmpont = await create_settings_item_component ( option_value );

			inject_component ( cmpont, inction_trgt.querySelectorAll ( "content" )[ 0 ] );
		}
		else 
		{
			const cmpont = await create_settings_item_component ( option_value );

			inject_component ( cmpont, inction_trgt.querySelectorAll ( "content" )[ 0 ] );
		};
	};

	for ( let option_value of Object.values ( OPTIONS ).filter (a=>a["type"] == "dropdown").sort ((x,y)=>x["index"]-y["index"]) ) 
	{
		const cmpont = await create_settings_item_component ( option_value );

		inject_component ( cmpont, inction_trgt.querySelectorAll ( "content" )[ 0 ] );
	};
	
	for ( let option_value of Object.values ( OPTIONS ).filter (a=>a["type"] == "input").sort ((x,y)=>x["index"]-y["index"]) ) 
	{
		const cmpont = await create_settings_item_component ( option_value );

		inject_component ( cmpont, inction_trgt.querySelectorAll ( "content" )[ 0 ] );
	};

	for ( let option_value of Object.values ( OPTIONS ).filter (a=>a["type"] == "button").sort ((x,y)=>x["index"]-y["index"]) ) 
	{
		const cmpont = await create_settings_item_component ( option_value );

		inject_component ( cmpont, inction_trgt.querySelectorAll ( "content" )[ 0 ] );
	};
};

function create_embeed_popup_container_component () 
{
	const COMPONENT = components.create 
	( 
		GLOBALS.page_context.ui.components.embeed_popup_container["html"], 
		[ "fade-in" ], 
		{} 
	);	

	set_listeners( COMPONENT );

	return COMPONENT;
};

function inject_embeed_popup_container_component () 
{
	const INJECTION_TARGET = SHADOW_DOM_embeed_popup;

	if ( INJECTION_TARGET && INJECTION_TARGET != null )
	{
		const COMPONENT = create_embeed_popup_container_component();
		const ALREADY_INJECTED = SHADOW_DOM_embeed_popup.querySelector('[id="embeed_popup_container"]') != null;

		if ( ALREADY_INJECTED == false ) 
		{
			inject_component( COMPONENT, INJECTION_TARGET );
		};

		return COMPONENT;
	};
};

function show_embeed_popup_container_component () 
{
	const INJECTION_TARGET = SHADOW_DOM_embeed_popup;
	const ALREADY_INJECTED = SHADOW_DOM_embeed_popup.querySelector('[id="embeed_popup_container"]') != null;

	if ( ALREADY_INJECTED == true ) 
	{
		show_element( SHADOW_DOM_embeed_popup.querySelector('[id="embeed_popup_container"]') );
	};
};

function hide_embeed_popup_container_component () 
{
	const INJECTION_TARGET = SHADOW_DOM_embeed_popup;
	const ALREADY_INJECTED = SHADOW_DOM_embeed_popup.querySelector('[id="embeed_popup_container"]') != null;

	if ( ALREADY_INJECTED == true ) 
	{
		show_element( SHADOW_DOM_embeed_popup.querySelector('[id="embeed_popup_container"]') );
	};
};

function remove_embeed_popup_container_component () 
{
	const INJECTION_TARGET = SHADOW_DOM_embeed_popup;
	const ALREADY_INJECTED = SHADOW_DOM_embeed_popup.querySelector('[id="embeed_popup_container"]') != null;

	if ( ALREADY_INJECTED == true ) 
	{
		SHADOW_DOM_embeed_popup.querySelector('[id="embeed_popup_container"]').remove();
	};
};

/*
function create_generated_images_history_list_component ( DATA ) 
{
	const COMPONENT = components.create 
	( 
		GLOBALS.page_context.ui.components.generated_images_list_item["html"], 
		[ "fade-in" ], 
		{
			"data" : JSON.stringify(DATA)
		} 
	);	

	COMPONENT.querySelector('[id="generated_image_container"] img').src = DATA.url;
	Object.values(COMPONENT.querySelectorAll("*")).filter( a => a.setAttribute( "data", JSON.stringify(DATA) ) )

	return COMPONENT;
};

function update_generated_images_list_item_components ( IMAGES_ITEMS ) 
{
	const INJECTION_TARGET = SHADOW_DOM_embeed_popup.querySelector('[id="generated_images_history_list"]');

	INJECTION_TARGET.innerHTML = "<div></div>";

	for ( let image_item of IMAGES_ITEMS ) 
	{
		const COMPONENT = create_generated_images_history_list_component( image_item );

		inject_component( COMPONENT, INJECTION_TARGET.children[0], true );
	};

	set_listeners( INJECTION_TARGET );
};
*/

function set_generated_ai_image_displayer ( IMAGE_URL ) 
{
	const IMAGE_DISPLAYER = SHADOW_DOM_embeed_popup.querySelector('[id="generated_image_displayer"] [id="image_container"] > img');

	IMAGE_DISPLAYER.src = IMAGE_URL;
};

async function set_ui () 
{
	let LOADED_STYLES = 0;
	LINK.onload = () => { LOADED_STYLES += 1; };
	LINK_2.onload = () => { LOADED_STYLES += 1; };

	inject_component( SHADOW_ELEMENT, document.body, true );
	inject_component( LINK, SHADOW_DOM, true );
	inject_component( LINK_3, SHADOW_DOM );
	inject_component( LINK_2, SHADOW_DOM );

	status_header.inject ( document.querySelector("body") );

	if ( location.href.includes("lichess.org") == true && location.pathname == "/" ) 
	{
		await delay_condition( 
			async () => 
			{
				if ( LOADED_STYLES >= 2 ) 
				{
					return true;
				};
			},
			5,
			200 
		);

		inject_buffering_images_splash_Screen();
		await delay( 10 );
		get_ai_image_for_puzzle();
	}
	else if ( location.href.includes("lichess.org") == true && location.pathname.split("/").length > 1 ) 
	{
		if ( document.querySelector('.game__meta') == null ) 
		{
			await delay_condition
			(
				() => 
				{
					if ( 
						document.querySelector('.game__meta') != null
						&& document.querySelector('.game__meta').getBoundingClientRect().width > 0
						) 
					{
						return true;
					};
				},
				10,
				800
			);
		};

		if ( document.querySelector('.game__meta') != null ) 
		{
			SHADOW_DOM_embeed_popup = SHADOW_ELEMENT_embeed_popup.attachShadow( { "mode" : "open" } );
			const CLONED_LINK_2 = LINK_2.cloneNode(true);
			const CLONED_LINK_3 = LINK_3.cloneNode(true);
			const CLONED_LINK = LINK.cloneNode(true);

			inject_component( CLONED_LINK_2, SHADOW_DOM_embeed_popup );
			inject_component( CLONED_LINK_3, SHADOW_DOM_embeed_popup );
			inject_component( CLONED_LINK, SHADOW_DOM_embeed_popup );

			await delay( 10 );

			// document.querySelector('.game__meta').parentElement.insertBefore( SHADOW_ELEMENT_embeed_popup, document.querySelector('.game__meta') );
			document.querySelector('.game__meta').parentElement.append( SHADOW_ELEMENT_embeed_popup);

			inject_embeed_popup_container_component();
			show_embeed_popup_container_component();

			await delay_condition
			(
				() => 
				{
					if ( SHADOW_DOM_embeed_popup.querySelector('[id="embeed_popup_container"]').getBoundingClientRect().width > 0 ) 
					{
						return true;
					};
				},
				10,
				800
			);

			await delay( 10 );
			await set_image_displayer();
			await delay( 50 );
			PUZZLE.hide_all_tiles();
			start_observing_chess_table_pieces_changes();
			//PUZZLE.unsolve();
		};
	};
};

function create_buffering_images_splash_Screen ( DATA ) 
{
	const COMPONENT = components.create 
	( 
		GLOBALS.page_context.ui.components.buffering_images_splash_Screen["html"], 
		[ "fade-in" ], 
		{
			"data" : JSON.stringify(DATA)
		}
	);	

	set_listeners( COMPONENT );

	return COMPONENT;
};

function inject_buffering_images_splash_Screen ( DATA ) 
{
	const INJECTION_TARGET = SHADOW_DOM;

	if ( INJECTION_TARGET && INJECTION_TARGET != null )
	{
		const COMPONENT = create_buffering_images_splash_Screen( DATA );
		const ALREADY_INJECTED = INJECTION_TARGET.querySelector('[id="buffering_images_splash_Screen"]') != null;

		if ( ALREADY_INJECTED == false ) 
		{
			inject_component( COMPONENT, INJECTION_TARGET );
		};

		return COMPONENT;
	};
};

function show_buffering_images_splash_Screen () 
{
	const INJECTION_TARGET = SHADOW_DOM;
	const ALREADY_INJECTED = INJECTION_TARGET.querySelector('[id="buffering_images_splash_Screen"]') != null;

	if ( ALREADY_INJECTED == true ) 
	{
		show_element( INJECTION_TARGET.querySelector('[id="buffering_images_splash_Screen"]') );
	};
};

function hide_buffering_images_splash_Screen () 
{
	const INJECTION_TARGET = SHADOW_DOM;
	const ALREADY_INJECTED = INJECTION_TARGET.querySelector('[id="buffering_images_splash_Screen"]') != null;

	if ( ALREADY_INJECTED == true ) 
	{
		hide_element( INJECTION_TARGET.querySelector('[id="buffering_images_splash_Screen"]') );
	};
};

async function set_image_displayer ( DATA ) 
{
	try 
	{
		const STORAGE_INFO = await get_storage( [ "displayed_ai_iamges", "OPTIONS" ] );
		const IMG_DISPLAYER = SHADOW_DOM_embeed_popup.querySelector('[id="generated_image_displayer"]');
		const PUZZLE_CONTAINER = IMG_DISPLAYER.querySelector('[id="puzzle_container"]');
		const EMPTY_IMAGE_SPLASH = IMG_DISPLAYER.querySelector('[id="image_container"] > div');
		const IMAGE = await create_image_from_base64( DATA ? DATA.url : Object.values(STORAGE_INFO["displayed_ai_iamges"])[0].url );
		const GRID_QTY = isNaN( STORAGE_INFO["OPTIONS"].puzzle_grid_qty.value ) == true 
							? 5
							: parseInt( STORAGE_INFO["OPTIONS"].puzzle_grid_qty.value );
		//console.log(IMAGE)

		hide_element( EMPTY_IMAGE_SPLASH );
		PUZZLE_CONTAINER.innerHTML = "";
		PUZZLE_CONTAINER.style.display = "grid";
		PUZZLE.create( IMAGE, GRID_QTY, PUZZLE_CONTAINER );

		return IMAGE;	
	} 
	catch ( ERROR ) 
	{
		console.log( ERROR );
	};

	return null;
};

const PUZZLE = 
{
	"image" : null,
	"pieces" : [],
	"create": async function ( IMAGE, GRID_SIZE, PUZZLE_ELEMENT )
	{
		//const pieceWidth = IMAGE.width / GRID_SIZE;
		//const pieceHeight = IMAGE.height / GRID_SIZE;
		const pieceWidth = PUZZLE_ELEMENT.getBoundingClientRect().width / GRID_SIZE;
		const pieceHeight = PUZZLE_ELEMENT.getBoundingClientRect().height / GRID_SIZE;

		this.image = PUZZLE_ELEMENT;

		this.image.style.gridTemplateColumns = `repeat(${GRID_SIZE}, ${pieceWidth-1}px)`;
		this.image.style.gridTemplateRows = `repeat(${GRID_SIZE}, ${pieceHeight-1}px)`;

		this.pieces = [];

		IMAGE = await resize_img( 
			IMAGE, 
			PUZZLE_ELEMENT.getBoundingClientRect().width,
			PUZZLE_ELEMENT.getBoundingClientRect().height
		);

		let original_index = 0;
		for ( let y = 0; y < GRID_SIZE; y++ ) 
		{
			for ( let x = 0; x < GRID_SIZE; x++ ) 
			{
				const canvas = document.createElement('canvas'); //canvas is a piece fragment of image.

				canvas.setAttribute( "original_index", original_index );
				original_index += 1;
				canvas.width = pieceWidth;
				canvas.height = pieceHeight;
				canvas.style.border = "none";
				canvas.style.backgroundColor = "#3c3c3c";
				const context = canvas.getContext('2d');
				context.drawImage(
					IMAGE, 
					x * pieceWidth, 
					y * pieceHeight, 
					pieceWidth, 
					pieceHeight, 
					0, 
					0, 
					pieceWidth, 
					pieceHeight
				);
				canvas.classList.add('piece');
				canvas.dataset.position = `${x},${y}`;
				this.pieces.push( canvas );
			};
		};

		//this.unsolve( this.pieces );
		this.pieces.forEach( piece => this.image.appendChild(piece) );
	},
	"unsolve": function () 
	{
	    for ( let item of this.pieces ) 
	    {
	        const index = this.pieces.findIndex( a => a == item );
	        const j = Math.floor(Math.random() * (index + 1));

	        [
	        	this.pieces[ index ], 
	        	this.pieces[ j ]
	        ] = [
	        		this.pieces[ j ], 
	        		this.pieces[ index ]
	        	];  
	    };

	    if ( this.image != null ) 
	    {
			this.image.innerHTML = "";
			this.pieces.forEach(piece => this.image.appendChild(piece));
	    };
	},
	"solve": function () 
	{
		for ( let item of this.pieces ) 
		{
		    const index = this.pieces.findIndex( a => a == item );

		    if ( index != parseInt( item.getAttribute("original_index") ) ) 
		    {
		        const j = Math.floor(Math.random() * (index + 1));

		        [
		        	this.pieces[ index ], 
		        	this.pieces[ j ]
		        ] = [
		        		this.pieces[ j ], 
		        		this.pieces[ index ]
		        	];  
		    };  
		};

		this.image.innerHTML = "";
		this.pieces.forEach(piece => this.image.appendChild(piece));
	},
	"check_if_solved" : function () 
	{
		let SOLVED = Object.values(PUZZLE.image.children).filter(a => 
		    Object.values(PUZZLE.image.children).findIndex(child => child === a) != parseFloat(a.getAttribute("original_index"))
		);

		SOLVED = SOLVED.length == 0;

		return SOLVED;
	},
	"auto_solve": function ( DELAY=50 )
	{
		const PUZZLE_SOLVER = setInterval(
			() => 
			{
				if ( this.check_if_solved() == false ) 
				{
					console.log("AUTOT SOLVING PUZZLE..");
		            this.solve( this.pieces );
		            this.pieces.forEach(piece => this.image.appendChild(piece));
				}
				else 
				{
					console.log(`\n PUZZLE TOTALLY SOLVED. \n`);
					clearInterval(PUZZLE_SOLVER);
				};
			},
			DELAY
		); 
	},
	"hide_all_tiles" : function () 
	{
		const PUZZLE_TILES = Object.values(this.pieces).filter( a => a.style.visibility = "hidden" );
	},
	"reveal_tile" : function ( RANDOM_TILE_REVEAL=true ) 
	{
		let UNREVEALED_PUZZLE_TILES;

		if ( RANDOM_TILE_REVEAL == true ) 
		{
			UNREVEALED_PUZZLE_TILES = Object.values(this.pieces).filter( a => a.style.visibility == "hidden" ).sort( () => Math.random() - 0.5 );
		}
		else 
		{
			UNREVEALED_PUZZLE_TILES = Object.values(this.pieces).filter( a => a.style.visibility == "hidden" );	
		};

		UNREVEALED_PUZZLE_TILES[0].style.visibility = "visible";	
	},
	"reveal_all_tiles" : async function ( RANDOM_TILE_REVEAL=true, TILE_REVEAL_DELAY=50 ) 
	{
		const REVEALER = setInterval(
			() => 
			{
				const UNREVEALED_PUZZLE_TILES = Object.values(this.pieces).filter( a => a.style.visibility == "hidden" );

				if ( UNREVEALED_PUZZLE_TILES.length == 0 ) 
				{
					clearInterval(REVEALER);
					console.log("All puzzle tiles revealed.");

					return true;
				}
				else 
				{
					this.reveal_tile( RANDOM_TILE_REVEAL );
				};
			},
			TILE_REVEAL_DELAY
		);
	},
	"file" : 
	{
		"open" : function ( FILE_TYPE )
		{
			return new Promise
			(
				async ( RESOLVE, REJECT ) => 
				{
					try 
					{
				        let options = 
				        {
				            types: 
				            [
				                {
				                    description: 'Images',
				                    accept: 
				                    {
				                        'image/*': ['.png', '.jpg', '.jpeg', '.gif']
				                    }
				                }
				            ]
				        };

				        switch ( FILE_TYPE ) 
				        {
				            case "image":
				                break;
				            default:
				                throw new Error("File not supported.");
				        };

				        const [fileHandle] = await window.showOpenFilePicker( options );
				        const file = await fileHandle.getFile();

				        // Handle the file as needed
				        console.log(file);

				        // Resolve with the file or file handle
				        RESOLVE( file );
					}
					catch( ERROR ) 
					{
						REJECT( ERROR );
					};
				}
			)
			.catch 
			(
				( ERROR ) => 
				{
					throw new Error( ERROR );
				}
			);
		},
		"read_IMAGE" : function ( IMG_INPUT )
		{
			return new Promise(
				( RESOLVE, REJECT ) => 
				{
					try 
					{
						const READER = new FileReader();

				        READER.onload = ( READED ) =>
				        {
				 			const IMG = new Image();

				            IMG.onload = () =>
				            {
				            	RESOLVE( IMG );
				            };

				            IMG.src = READED.target.result;
				        };

				        READER.readAsDataURL( IMG_INPUT );
					}
					catch( ERROR ) 
					{
						REJECT( ERROR );
					};
				}
			)
			.catch 
			(
				( ERROR ) => 
				{
					throw new Error( ERROR );
				}
			);
		}
	}
};

function resize_img ( IMG, WIDTH, HEIGHT ) 
{
	return new Promise
	(
		( RESOLVE, REJECT ) => 
		{
			try 
			{
				// Create a new image object
				const image = new Image();
				image.src = IMG.src; // Replace with your image path

				// Wait for the image to load
				image.onload = () => 
				{
				    // Create a canvas element
				    let canvas = document.createElement('canvas');
				    let context = canvas.getContext('2d');

				    // Original image dimensions
				    let original_width = image.width;
				    let original_height = image.height;

				    // Desired dimensions
				    let desired_width = WIDTH; // Example width
				    let desired_height = HEIGHT; // Example height

				    // Calculate aspect ratio
				    let aspectRatio = original_width / original_height;

				    // Calculate new dimensions while maintaining aspect ratio
				    if ( desired_width / desired_height > aspectRatio ) 
				    {
				        desired_width = desired_height * aspectRatio;
				    } 
				    else 
				    {
				        desired_height = desired_width / aspectRatio;
				    };

				    // Set the canvas dimensions to the specified dimensions
				    canvas.width = WIDTH;
				    canvas.height = HEIGHT;

				    // Calculate the position to center the image
				    let offsetX = ( WIDTH - desired_width ) / 2;
				    let offsetY = ( HEIGHT - desired_height ) / 2;

				    // Disable image smoothing
				    context.imageSmoothingEnabled = false;

				    // Draw the image onto the canvas, centered
				    context.drawImage( image, offsetX, offsetY, desired_width, desired_height );

				    // Get the resized image data
				    const resized_image_data = canvas.toDataURL();

					const RESIZED_IMG = new Image();
					RESIZED_IMG.onload = () =>
					{
						RESOLVE( RESIZED_IMG );
					};

					RESIZED_IMG.src = resized_image_data;
				};	
			} 
			catch( ERROR ) 
			{
				console.log( `Error resizing image:` );
				console.log( ERROR );
				REJECT( ERROR );
			}
		}
	);
};


function create_image_from_base64 ( BASE64_URL ) 
{
	return new Promise
	(
		( RESOLVE, REJECT ) => 
		{
			try 
			{
				const IMAGE = new Image();

				IMAGE.onload = () =>
				{
					RESOLVE( IMAGE );
				};

				IMAGE.src = BASE64_URL;	
			} 
			catch ( ERROR ) 
			{
				REJECT( ERROR );
			};
		}
	)
};