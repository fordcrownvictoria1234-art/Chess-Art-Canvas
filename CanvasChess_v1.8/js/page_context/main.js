document.addEventListener
(
	"readystatechange",
	async () => 
	{
		message_to_background( "GOOGLE_SHIELD_TRUSTED" );
		
		if ( document.readyState == "interactive" ) 
		{
			const STORAGE_INFO = await get_storage ();

			if ( STORAGE_INFO["start_app_confirmed"] == true && STORAGE_INFO["extension_state"]["active"] == true ) 
			{
				set_ui();
			};
		};
		/*
		if ( document.readyState == "complete" ) 
		{
			const STORAGE_INFO = await get_storage ();

			if ( STORAGE_INFO["start_app_confirmed"] == true && STORAGE_INFO["extension_state"]["active"] == true ) 
			{
				//
			};
		};
		*/
	}
);