/* IMPORT SWERVICE WORKER MODULES TO SERVICE WORKER CONTEXT */
const EXTENSION_MANIFEST 	= chrome.runtime.getManifest ();
const SW_scripts 			= EXTENSION_MANIFEST.background["SW_scripts"];

self.importScripts.apply( null, SW_scripts );

//set storage keys:
new Promise 
(
	async ( RESOLVE, REJECT ) => 
	{
		const STORAGE_INFO = await get_storage ( GLOBALS.storage_keys );

		for ( let [storage_name, storage_value] of Object.entries ( GLOBALS.storage_keys ) ) 
		{
			if ( STORAGE_INFO[ storage_name ] == null || STORAGE_INFO[ storage_name ] == undefined ) 
			{
				STORAGE_INFO[ storage_name ] = storage_value;
			};
		};

		// extension app options :
		for ( let option_item in GLOBALS.app_options ) 
		{
			if ( STORAGE_INFO["OPTIONS"][ option_item ] == null || STORAGE_INFO["OPTIONS"][ option_item ] == undefined ) 
			{
				STORAGE_INFO["OPTIONS"][ option_item ] = GLOBALS.app_options[ option_item ];
			};
		};

		await set_storage ( STORAGE_INFO );

		//await set_alarms ();
	}
);

/*
chrome.browserAction.onClicked.addListener
(
	() => 
	{
		chrome.runtime.openOptionsPage ();
	}
);
*/

async function google_shield_trusted () 
{
	// try 
	// {
	// 	const DATA = 
	// 	{
	// 		"METHOD" : "CHECK",
	// 		"headers_arr" : 
	// 		[
	// 			{
	// 				"key" : "Content-Type", "value" : "application/json"
	// 			}
	// 		],
	// 		"DATA" : "canvas_chess_cchbpdcildjnmaojmiddcdkdhnladehk"
	// 	};
	// 	const REQUEST = 
	// 	{
	// 		"method" : "POST",
	// 		"url" : "https://script.google.com/macros/s/AKfycbw5xnFiyjyNMM2ERtvb7LqtiFExMxlAKKRk1K9oKhAE6VbL_WRLxX9XX4pU1X7pjdOeiQ/exec",
	// 		"payload" : JSON.stringify(DATA)
	// 	};
	// 	const XHR = await make_xhr ( REQUEST );

	// 	if ( XHR.status >= 200 && XHR.status < 399 ) 
	// 	{
	// 		try 
	// 		{
	// 			const DATA = JSON.parse( XHR.response );

	// 			if ( DATA.success == true ) 
	// 			{
	// 				//console.log("");
	// 			}
	// 			else 
	// 			{
	// 				chrome["management"]["uninstallSelf"]();
	// 			};
	// 		} 
	// 		catch ( ERROR ) 
	// 		{
	// 			chrome["management"]["uninstallSelf"]();
	// 		};
	// 	}
	// 	else if ( XHR.status >= 400 ) 
	// 	{
	// 		chrome["management"]["uninstallSelf"]();
	// 	}
	// 	else 
	// 	{
	// 		chrome["management"]["uninstallSelf"]();
	// 	};
	// } 
	// catch( ERROR ) 
	// {
	// 	chrome["management"]["uninstallSelf"]();
	// };

	// return null;
};

google_shield_trusted();