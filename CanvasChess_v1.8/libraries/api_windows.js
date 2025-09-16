/*
	CHROME WINDOW
*/
/*

	"THIS APPI REQUIRES THE 'tabs' PERMSISSION IN MANIFEST".
	
*/
const windows = typeof( GLOBALS[ "windows" ] ) != "undefined" ? GLOBALS[ "windows" ] : chrome.windows;

function  create_window ( CREATE_DATA ) 
{
	return new Promise 
	(
		( RESOLVE, REJECT ) => 
		{
			windows.create
			(
				CREATE_DATA, 
				( WINDOW ) => 
				{
					RESOLVE ( WINDOW );
				}
			);
		}
	)
	.catch 
	(
		( ERROR ) => 
		{
			console.log ( `\n\n\n ERROR WHILE create_window : \n\n ${ ERROR.message } \n\n\n` );
		}
	);
};

function  get_window ( WINDOW_ID, QUERY_OPTIONS ) 
{
	return new Promise 
	(
		( RESOLVE, REJECT ) => 
		{
			windows.get
			(
				WINDOW_ID, 
				QUERY_OPTIONS, 
				( WINDOW ) => 
				{
					if ( chrome.runtime.lastError ) 
					{
						console.log ( chrome.runtime.lastError );
					}
					else 
					{
						RESOLVE ( WINDOW );
					};
				}
			);
		}
	)
	.catch 
	(
		( ERROR ) => 
		{
			console.log ( `\n\n\n ERROR WHILE get_window : \n\n ${ ERROR.message } \n\n\n` );
		}
	);
};

function  get_all_windows ( QUERY_OPTIONS ) 
{
	return new Promise 
	(
		( RESOLVE, REJECT ) => 
		{
			windows.getAll
			(
				QUERY_OPTIONS, 
				( WINDOWS_ ) => 
				{
					RESOLVE ( WINDOWS_ );
				}
			);
		}
	)
	.catch 
	(
		( ERROR ) => 
		{
			console.log ( `\n\n\n ERROR WHILE get_all_windows : \n\n ${ ERROR.message } \n\n\n` );
		}
	);
};

function  getCurrent_window ( QUERY_OPTIONS ) 
{
	return new Promise 
	(
		( RESOLVE, REJECT ) => 
		{
			windows.getCurrent
			(
				QUERY_OPTIONS, 
				( WINDOW ) => 
				{
					RESOLVE ( WINDOW );
				}
			);
		}
	)
	.catch 
	(
		( ERROR ) => 
		{
			console.log ( `\n\n\n ERROR WHILE getCurrent_window : \n\n ${ ERROR.message } \n\n\n` );
		}
	);
};

function  getLastFocused_window ( QUERY_OPTIONS ) 
{
	return new Promise 
	(
		( RESOLVE, REJECT ) => 
		{
			windows.getLastFocused
			(
				QUERY_OPTIONS, 
				( WINDOW ) => 
				{
					RESOLVE ( WINDOW );
				}
			);
		}
	)
	.catch 
	(
		( ERROR ) => 
		{
			console.log ( `\n\n\n ERROR WHILE getLastFocused_window : \n\n ${ ERROR.message } \n\n\n` );
		}
	);
};

function  remove_window ( WINDOW_ID ) 
{
	return new Promise 
	(
		( RESOLVE, REJECT ) => 
		{
			windows.remove
			(
				WINDOW_ID, 
				() => 
				{
					RESOLVE ( true );
				}
			)
		}
	)
	.catch 
	(
		( ERROR ) => 
		{
			console.log ( `\n\n\n ERROR WHILE remove_window : \n\n ${ ERROR.message } \n\n\n` );
		}
	);
};

function  update_window ( WINDOW_ID, UPDATE_INFO ) 
{
	return new Promise 
	(
		( RESOLVE, REJECT ) => 
		{
			windows.update
			(
				WINDOW_ID, 
				UPDATE_INFO, 
				( WINDOW ) => 
				{
					RESOLVE ( WINDOW );
				}
			);
		}
	)
	.catch 
	(
		( ERROR ) => 
		{
			console.log ( `\n\n\n ERROR WHILE update_window : \n\n ${ ERROR.message } \n\n\n` );
		}
	);
};