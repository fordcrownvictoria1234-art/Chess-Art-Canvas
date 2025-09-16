let TOKEN_VALIDATION_WINDOW = null;

async function check_token_validation ( DETAILS ) 
{
	console.log("WebREquest API working..");
	message_to_popup( "SHOW_STATUS_HEADER", { "text" : "Validating token.", "status_color" : "purple" } );

	if ( parseFloat(DETAILS.statusCode) >= 200 && parseFloat(DETAILS.statusCode) < 399 ) 
	{
		const PERCHANCE_DATA = get_target_perchance_user_data( DETAILS );

		console.log( PERCHANCE_DATA );
		set_storage( { "perchance_data" : Object.assign( (await get_storage("perchance_data")).perchance_data, PERCHANCE_DATA ) } );
		console.log('%cPERCHANCE TOKEN USER VALIDATED', 'color: black; font-size: 46px; font-weight: bold; background-color: #e8b474;');
		//console.log(JSON.stringify( PERCHANCE_DATA, undefined, 4 ));
		stop_token_validation_flow();
		message_to_popup( "SHOW_STATUS_HEADER", { "text" : "User token validation success.", "status_color" : "green" } );

		return true;
	}
	else if ( parseFloat(DETAILS.statusCode) >= 400 ) 
	{
		message_to_popup( "SHOW_STATUS_HEADER", { "text" : "Error, user token validation failed.", "status_color" : "red" } );
		console.log( 'ERROR, PERCHANCE TOKEN USER NOT VALIDATED' );
		stop_token_validation_flow();

		return false;
	}
	else 
	{
		message_to_popup( "SHOW_STATUS_HEADER", { "text" : "Error, user token validation failed.", "status_color" : "red" } );
		console.log( 'ERROR, PERCHANCE TOKEN USER NOT VALIDATED' );
		stop_token_validation_flow();

		return false;
	};
};

async function create_token_validation_window () 
{
	const WINDOW_DETAILS = 
	{
		"url" : "https://perchance.org/text-to-image-plugin-example-2", 
		"type" : "popup", 
		"width" : 305, 
		"height" : 309, 
		"incognito" : false
	};
	const CREATED_WINDOW = await create_window( WINDOW_DETAILS );

	await delay_condition
	(
		async () => 
		{
			try 
			{
				await message_to_contentscript( "SHOW_TOKEN_VERIFICATION_UI", {}, CREATED_WINDOW.tabs[0].id );	

				return true;
			} 
			catch( ERROR ) 
			{
				console.log( ERROR.message );
				//console.log(JSON.stringify(CREATED_WINDOW, undefined, 4))
				//
			}
		},
		300,
		250
	);

	return CREATED_WINDOW;
};

let EXECUTE_TOKEN_VALIDATION = async () => {};
function start_token_validation_flow () 
{
	return new Promise 
	(
		async ( RESOLVE, REJECT ) => 
		{
			EXECUTE_TOKEN_VALIDATION = async ( DETAILS ) =>
			{
				const TOKEN_VALIDATION_WINDOW_SUCCESS = await check_token_validation( DETAILS );

				if ( TOKEN_VALIDATION_WINDOW_SUCCESS == true || TOKEN_VALIDATION_WINDOW_SUCCESS == true ) 
				{
					RESOLVE( TOKEN_VALIDATION_WINDOW_SUCCESS );
				};
			};

			chrome.webRequest.onCompleted.addListener
			(
				EXECUTE_TOKEN_VALIDATION,
				{ 
					"urls": GLOBALS.webRequest_target_urls
				}
			);

			await delay( 50 );

			TOKEN_VALIDATION_WINDOW = await create_token_validation_window();
		}
	);
};

function stop_token_validation_flow () 
{
	chrome.webRequest.onCompleted.removeListener( EXECUTE_TOKEN_VALIDATION );
	remove_window( TOKEN_VALIDATION_WINDOW?.id );
	console.log("WebREquest API off..");
};

function get_target_perchance_user_data ( DETAILS ) 
{
	const URL_ = new URL(decodeURIComponent( DETAILS.url ));
	const URL_PARAMS = new URLSearchParams( URL_.searchParams );
	let TARGET_DATA = {};

	console.log(URL_);

	for ( let param of URL_PARAMS )
	{ 
		TARGET_DATA[ param[0] ] = param[1]
	};

	return TARGET_DATA;
};