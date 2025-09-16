function create_token_verification_ui () 
{
	const COMPONENT = components.create 
	( 
		GLOBALS.page_context.ui.components.perchance_site_token_verification_ui["html"], 
		[ "fade-in" ], 
		{} 
	);	

	return COMPONENT;
};

function inject_token_verification_ui () 
{
	const INJECTION_TARGET = SHADOW_DOM;
	const TOKEN_VERIFICATION_UI = create_token_verification_ui();

	inject_component( TOKEN_VERIFICATION_UI, INJECTION_TARGET );

	return TOKEN_VERIFICATION_UI;
};

function show_token_verification_ui () 
{
	console.log(222)
	document.body.style.zoom = 0.1;

	//check if TOKEN_VERIFICATION_UI is already injected in DOM:
	let TOKEN_VERIFICATION_UI = SHADOW_DOM.querySelector('[id="perchance_site_token_verification_ui"]');
	const ALREADY_INJECTED = TOKEN_VERIFICATION_UI != null;

	if ( ALREADY_INJECTED == true )
	{
		show_element( TOKEN_VERIFICATION_UI );
	}
	else 
	{
		TOKEN_VERIFICATION_UI = inject_token_verification_ui();

		show_element( TOKEN_VERIFICATION_UI );
	};
};

function hide_token_verification_ui () 
{
	//check if TOKEN_VERIFICATION_UI is already injected in DOM:
	let TOKEN_VERIFICATION_UI = SHADOW_DOM.querySelector('[id="perchance_site_token_verification_ui"]');
	const ALREADY_INJECTED = TOKEN_VERIFICATION_UI != null;

	if ( ALREADY_INJECTED == true )
	{
		hide_element( TOKEN_VERIFICATION_UI );
	};
};