//set scannner changes states changes listener:
chrome.storage.onChanged.addListener 
(
	async ( KEYS ) => 
	{
		if ( KEYS[ "start_app_confirmed" ] ) 
		{
			if ( KEYS[ "start_app_confirmed" ]["newValue"] == true ) 
			{
				/**/
			};
		};

		if ( KEYS[ "displayed_ai_iamges" ] ) 
		{
			if ( document.querySelector('.mchat.mchat-optional') != null ) 
			{
				await set_image_displayer();
				//PUZZLE.unsolve();
			};
		};

		if ( KEYS[ "OPTIONS" ] ) 
		{
			if ( KEYS[ "OPTIONS" ].newValue.puzzle_grid_qty ) 
			{
				if ( document.querySelector('.mchat.mchat-optional') != null ) 
				{
					await delay( 50 );
					await set_image_displayer();
					await delay(10);
					PUZZLE.hide_all_tiles();
					//PUZZLE.unsolve();
				};
			};
		};
	}
);