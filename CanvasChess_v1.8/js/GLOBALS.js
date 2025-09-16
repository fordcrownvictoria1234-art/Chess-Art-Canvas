const local_storage 	= chrome.storage.local;
const storage_onchange 	= chrome.storage.onChanged;
const extension_info 	= chrome.runtime.getManifest ();
const GLOBALS 			= 
{
	webRequest_target_urls 	: [ "*://*.perchance.org/api/generate?prompt=*" ],
	context_menus 			: chrome.contextMenus,
	identity 				: chrome.identity,
	tabs 					: chrome.tabs,
	extension_icon 			: chrome.runtime.getURL( "/assets/logo/logo.svg" ),
	extension_name 			: extension_info.name,
	extension_description 	: extension_info.description,
	extension_version		: extension_info.version,

	status_colors : 
	{
		off : "#ff1515",
		on 	: "#00ff00",
		warning : "#ffb400"
	},
	storage_keys : 
	{
		"extension_state" 				: { "active" : true },
		"start_app_confirmed" 			: false,
		"OPTIONS" 						: {},
		"heroku_credentials" 			: null,
		"TASKS_LOG" 					: "",
		"perchance_data" 				: { "last_thread_used" : 0, "thread_limit" : 6 },
		"last_ai_image_prompt_input" 	: "An epic Chess match",
		"displayed_ai_iamges" 			: {},
		"PERCHANCE_API_USE_CREDENTIALS" : false
	},

	background_context : 
	{
		ui : 
		{
			components : 
			{
				state_info_item : 
				{
					"id" : "state_info_item",
					"html" : 
					`
					<state-item style="
					   display: flex;
					   background-color: black;
					   padding: 7px;
					   border-radius: 6px;
					   margin: 0px 12px 0px 0px;
					   " id="">
					   <div style="
					      display: flex;
					      flex-direction: row;
					      align-items: center;
					      justify-content: space-between;
					      ">
					      <text style="
					         font-family: helvetica, arial, roboto;
					         font-size: 9px;
					         font-weight: 700;
					         color: white;
					         margin-right: 8px;
					         "></text>
					      <status-dot style="
					         width: 7px;
					         height: 7px;
					         display: flex;
					         background-color: #ff1515;
					         border-radius: 3px;
					         "></status-dot>
					   </div>
					</state-item>
					`
				},
				selected_tasks : 
				{
					"id" : "selected_tasks",
					"html" : 
					`
					<list-item style="
					    display: flex;
					    ">
					    <div style="
					        display: flex;
					        flex-direction: row;
					        align-items: center;
					        justify-content: space-between;
					        background-color: #581134;
					        height: 34px;
					        ">
					        <input type="checkbox" id="checkbox_Comment_task">
					        <text id="task_name" 
					        	style="
					            font-family: helvetica, arial, robotop;
					            font-size: 10px;
					            color: white;
					            font-weight: 700;
					            padding: 15px;
					            "></text>
					    </div>
					</list-item>
					`
				},
				main_actions :
				{
					"id" : "main_action_btn",
					"html" : 
					`
					<list-item id="" class="fade-in" style="margin:13px;">
					    <div style="
					        background: radial-gradient(circle at 30% 107%, #fdf497 0%, #fdf497 5%, #fd5949 45%,#d6249f 60%,#285AEB 90%);
					        padding: 1px;
					        border-radius: 6px;
					        " class="">
					        <button style="
					            display: flex;
							    width: 154px;
							    height: 41px;
					            align-items: center;
					            justify-content: center;
					            color: white;
					            background-color: #120b0e;
					            border: none;
					            border-radius: 5px;
					            font-family: helvetica, arial, roboto;
					            font-weight: 500;
					            cursor: pointer;
					            font-size: 11px;
					            padding: 0px 32px 0px 32px;
					            " class=""></button>
					    </div>
					</list-item>
					`
				},
				welcome_screen_action :
				{
					"button" : 
					{
						"id" : "welcome_screen_action",
						"html" : 
						`
						<div style="
						    background: linear-gradient(90deg, rgba(49,255,132,1) 0%, rgba(29,247,253,1) 35%, rgba(252,69,243,1) 80%);
						    padding: 2px;
						    border-radius: 9px;
						    display: flex;
						    width: 100%;
						    " id="">
						    <button style="
						        display: flex;
						        width: 100%;
						        height: 29px;
						        align-items: center;
						        justify-content: center;
						        color: white;
						        background-color: #000000;
						        border: none;
						        border-radius: 5px;
						        font-family: helvetica, arial, roboto;
						        font-weight: 600;
						        cursor: pointer;
						        font-size: 10px;
						        "></button>
						</div>
						`
					},
					"input" : 
					{
						"id" : "welcome_screen_action",
						"html" : 
						`
						<div style="
						    background: linear-gradient(90deg, rgb(1 227 255) 0%, rgba(29,247,253,1) 35%, rgb(128 33 235) 80%);
						    padding: 1px;
						    border-radius: 3px;
						    display: flex;
						    width: 100%;
						    " class="">
						    <input type="text" placeholder="user" id="" style="
						        border: 1px solid #000000;
						        background-color: #000000;
						        padding: 9px;
						        color: #8edbe6;
						        border-radius: 5px;
						        display: flex;
						        width: 100%;
						        ">
						</div>
						`
					}
				},
				OPTIONS_SETTINGS : 
				{
					"input" : 
					{
						"type" : "input",
						"id" : "OPTIONS_SETTINGS_input",
						"html" : 
						`
			            <div style="
			                display: flex;
			                flex-direction: column;
			                align-items: center;
			                justify-content: space-between;
			                width: 100%;
			                height: fit-content;
			                max-height: 440px;
			                margin-bottom: 14px;
			                " class="fade-in" option_id="">
			                <s-item style="
			                    border: 1px solid black;
			                    display: flex;
			                    width: 93%;
			                    background-color: #000000;
			                    box-shadow: 0px 0px 11px -5px #ffffff;
			                    " id="" class="">
			                    <div style="
			                        display: flex;
			                        flex-direction: row;
			                        align-items: center;
			                        justify-content: space-between;
			                        width: 100%;
			                        padding: 18px;
			                        " class="">
			                        <text style="
			                            display: flex;
			                            font-size: 13px;
			                            font-weight: 500;
			                            font-family: helvetica, arial, roboto;
			                            color: white;
			                            " id="option_title" class=""></text>
			                        <div style="
			                            display: flex;
			                            background: linear-gradient(
			                            90deg
			                            , rgba(49,255,132,1) 0%, rgba(29,247,253,1) 35%, #b44dff 80%);
			                            padding: 1px;
			                            border-radius: 4px;
			                            ">
			                            <input type="text
			                                " style="
			                                display: flex;
			                                border-radius: 4px;
			                                border: none;
			                                background-color: black;
			                                color: #ffffff;
			                                padding: 4px;
			                                font-family: helvetica, arial, roboto;
			                                font-weight: 500;
			                                font-size: 13px;
			                                width: 19vw;
			                                " id="option_value" option_data="" option_id="" class="">
			                        </div>
			                    </div>
			                </s-item>
			            </div>
						`
					},
					"toggle" : 
					{
						"type" : "toggle",
						"id" : "OPTIONS_SETTINGS_toggle",
						"html" : 
						`
			            <div style="
			                display: flex;
			                flex-direction: column;
			                align-items: center;
			                justify-content: space-between;
			                width: 100%;
			                height: fit-content;
			                max-height: 440px;
			                margin-bottom: 14px;
			                ">
			                <s-item style="
			                    border: 1px solid black;
			                    border-radius: 8px;
			                    display: flex;
			                    width: 93%;
			                    background-color: #000000;
			                    box-shadow: 0px 0px 11px -5px #ffffff;
			                    " id="">
			                    <div style="
			                        display: flex;
			                        flex-direction: row;
			                        align-items: center;
			                        justify-content: space-between;
			                        width: 100%;
			                        padding: 18px;
			                        ">
			                        <text style="
			                            display: flex;
			                            font-size: 13px;
			                            font-weight: 500;
			                            font-family: helvetica, arial, roboto;
			                            color: white;
			                            " id="option_title"></text>
			                        <div style="
			                            display: flex;
			                            background: linear-gradient(
			                            90deg
			                            , rgba(49,255,132,1) 0%, rgba(29,247,253,1) 35%, #b44dff 80%);
			                            padding: 1px;
			                            border-radius: 23px;
			                            ">
			                            <label class="switch" style="
			                                "> <input  id="option_value" type="checkbox"><span class="slider round"></span> </label>
			                        </div>
			                    </div>
			                </s-item>
			            </div>
						` 
					}
				}
			},
			options_page : 
			{
				states_info : 
				{
					"extension_state" :
					{ 
						"value" : "Turned On" 
					}
				},		
				main_actions : 
				{
					/*
					"action_name_id" :
					{ 
						"id" : "action_name_id",
						"value" : "Your action name here" 
					}
					*/
				},
				welcome_screen_actions : 
				{
					"start_app" :
					{ 
						"type" : "button",
						"id" : "START_APP",
						"value" : "START APP" 
					}
				},
				actions : 
				{

				}
			}
		}
	},
	popup_context : 
	{
		ui : 
		{
			components : 
			{
				state_info_item : 
				{
					"id" : "state_info_item",
					"html" : 
					`
					<state-item cid="state_info_item" id="">
					    <div>
					        <text></text>
					        <status-dot></status-dot>
					    </div>
					</state-item>
					`
				},
				selected_tasks : 
				{
					"id" : "selected_tasks",
					"html" : 
					`
					<list-item cid="selected_tasks">
					    <div>
					        <input type="checkbox" id="checkbox_Comment_task">
					        <text id="task_name"></text>
					    </div>
					</list-item>

					`
				},
				main_actions :
				{
					"id" : "main_action_btn",
					"html" : 
					`
					<list-item cid="main_action_btn" class="fade-in">
					    <div>
					        <button></button>
					    </div>
					</list-item>
					`
				},
				welcome_screen_action :
				{
					"button" : 
					{
						"id" : "welcome_screen_action",
						"html" : 
						`
						<div cid="welcome_screen_action_BUTTON">
						    <button></button>
						</div>
						`
					},
					"input" : 
					{
						"id" : "welcome_screen_action",
						"html" : 
						`
						<div cid="welcome_screen_action_INPUT">
						    <input type="text" placeholder="user">
						</div>
						`
					}
				},
				OPTIONS_SETTINGS : 
				{
					"input" : 
					{
						"type" : "input",
						"id" : "OPTIONS_SETTINGS_input",
						"html" : 
						`
						<div cid="OPTIONS_SETTINGS_input" class="fade-in" option_id="">
						    <s-item>
						        <div>
						            <text id="option_title"></text>
						            <div>
						                <input type="text" id="option_value" option_data="" option_id="">
						            </div>
						        </div>
						    </s-item>
						</div>
						`
					},
					"toggle" : 
					{
						"type" : "toggle",
						"id" : "OPTIONS_SETTINGS_toggle",
						"html" : 
						`
						<div cid="OPTIONS_SETTINGS_toggle">
						    <s-item>
						        <div>
						            <text id="option_title"></text>
						            <div>
						                <label class="switch">
						                    <input id="option_value" type="checkbox">
						                    <span class="slider round"></span>
						                </label>
						            </div>
						        </div>
						    </s-item>
						</div>
						` 
					},
					"button" : 
					{
						"type" : "button",
						"id" : "OPTIONS_SETTINGS_button",
						"html" : 
						`
						<div cid="OPTIONS_SETTINGS_button">
						    <s-item>
						        <div>
						            <text id="option_title"></text>
						            <div>
						                <button id="option_value"></button>
						            </div>
						        </div>
						    </s-item>
						</div>
						` 
					},
					"dropdown" : 
					{
						"type" : "dropdown",
						"id" : "OPTIONS_SETTINGS_dropdown",
						"html" : 
						`
						<div cid="OPTIONS_SETTINGS_dropdown">
						    <s-item>
						        <div>
						            <text id="option_title"></text>
						            <div>
						                <select id="option_value"></select>
						            </div>
						        </div>
						    </s-item>
						</div>
						` 
					}
				}
			},
			options_page : 
			{
				states_info : 
				{
					"extension_state" :
					{ 
						"value" : "Turned On" 
					}
				},		
				main_actions : 
				{			
					/*
					"action_name_id" :
					{ 
						"id" : "action_name_id",
						"value" : "Your action name here" 
					}
					*/
				},
				welcome_screen_actions : 
				{
					/*
					"auth_user_input" : 
					{
						"type" : "input",
						"id" : "auth_user_input",
						"value" : "User" 
					},
					"auth_key_input" : 
					{
						"type" : "input",
						"id" : "auth_key_input",
						"value" : "Key" 
					},
					*/
					"start_app" :
					{ 
						"type" : "button",
						"id" : "START_APP",
						"value" : "START APP" 
					}
				}
			}
		}
	},
	page_context : 
	{
		ui :
		{
			components : 
			{
				/*
				your_component_name_id : 
				{
					"id" : "your_component_name_id",
					"html" : 
					`
					//your component html
					`
				}
				*/
				perchance_site_token_verification_ui : 
				{
					"id" : "perchance_site_token_verification_ui",
					"html" : 
					`
					<div cid="perchance_site_token_verification_ui" id="perchance_site_token_verification_ui">
						<div>
							<div id="loading_sprite" class="heartbeat">
								<img src="${ chrome.runtime.getURL("/assets/logo/logo.svg") }">
							</div>

							<div id="section_title_main">
								<div>
									<text> Verifying token </text>
								</div>
							</div>

							<div id="section_title_sec">
								<div>
									<text> Verifying user by key with <a href="https://perchance.com" target="_blank">Perchance.com</a>. Do no close this window.</text>
								</div>
							</div>
						</div>
					</div>
					`
				},
				embeed_popup_container : 
				{
					"id" : "embeed_popup_container",
					"html" : 
					`
					<div id="embeed_popup_container">
						<div>
							<div id="embeed_popup" class="fade-in">
								<div>
									<div id="popup_header">
										<div>
											<div id="branding">
												<div>
													<div id="extension_logo">
														<div>
															<img src="${ chrome.runtime.getURL("/assets/icons/32.png") }">
														</div>
													</div>

													<div id="extension_name">
														<div>
															<text> ${ extension_info.name } </text>
														</div>
													</div>
												</div>
											</div>

											<div id="popup_actions">
												<div>
													<div listener_id="quit_embeed_popup" id="quit_popup">
														<div>
															<img src="${ chrome.runtime.getURL("/assets/icons/quit_icon.png") }">
														</div>
													</div>
												</div>
											</div>
										</div>
									</div>

									<div id="popup_content">
										<div>
											<div id="section_name">
												<div>
													<text> Image Output </text>
												</div>
											</div>

											<div id="generated_image_displayer">
												<div id="generated_image_actions" >
													<div>
														<div listener_id="download_generated_image" id="download_generated_image">
															<img src="${ chrome.runtime.getURL("/assets/icons/download_icon.svg") }">
														</div>
													</div>
												</div>

												<div id="image_container" class="fade-in">
													<div>
														<img class="fade-in" src="${ chrome.runtime.getURL("/assets/icons/general_empty_image.png") }">
													</div>
													<div id="puzzle_container">
													</div>
												</div>
											</div>

											<div id="section_name">
												<div>
													<text> Actions: </text>
												</div>
											</div>

											<div id="puzzle_actions">
												<div>
													<!--
													<div listener_id="shuffle_image" id="shuffle_image">
														<div>
															<button> Shuffle image </button>
														</div>
													</div>
													-->
													<div listener_id="get_new_image" id="get_new_image">
														<div>
															<button> Get new image </button>
														</div>
													</div>

													<div listener_id="reveal_all_tiles" id="reveal_all_tiles">
														<div>
															<button> Reveal all tiles </button>
														</div>
													</div>
													<!--
													<div listener_id="auto_solve_puzzle" id="auto_solve_puzzle">
														<div>
															<button> Auto solve image </button>
														</div>
													</div>
													-->
												</div>
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					</div>
					`
				},
				generated_images_list_item : 
				{
					"id" : "generated_images_list_item",
					"html" : 
					`
					<div id="generated_images_list_item">
						<div>
							<div id="generated_image_actions">
								<div>
									<div listener_id="remove_image" id="remove_image">
										<img src="${ chrome.runtime.getURL("/assets/icons/quit_icon.png") }">
									</div>

									<div listener_id="download_history_image_list_item" id="download_history_image_list_item">
										<img src="${ chrome.runtime.getURL("/assets/icons/download_icon.svg") }">
									</div>
								</div>
							</div>

							<div id="generated_image_container">
								<img src="">
							</div>
						</div>
					</div>
					`
				},
				buffering_images_splash_Screen : 
				{
					"id" : "buffering_images_splash_Screen",
					"html" : 
					`
					<div id="buffering_images_splash_Screen" class="fade-in">
						<div>
							<div id="branding">
								<div id="extension_logo">
									<img src="${ chrome.runtime.getURL("/assets/logo/logo.svg") }" class="vibrate-1">
								</div>

								<div id="extension_name">
									<text> ${ extension_info.name } </text>
								</div>
							</div>

							<div id="content">
								<div>
									<div id="message">
										<text> ${ "Getting Puzzle AI image.. don't refresh / close / unfocus this tab." } </text>
									</div>
								</div>
							</div>
						</div>
					</div>
					`
				}
			}
		}
	}
};

GLOBALS[ "app_options" ] = 
{
	/*
	"your_option_name_id" : 
    {
        "option_id"         : "your_option_name_id", //option key to be setted in the storage.
        "alarm_id"          : "your_option_name_id",
        "time_in_minutes"   : 2,
        "title"             : "Your Option Name:",
        "type"              : "input", // || "input" || "button" || "dropdown"
        "RECOMENDED_VALUE"  : null,
        "value"             : 30 / 60, // || "string" if input, button, dropdown.
        "time_type"         : "seconds",
        "index"             : 2, //position of the option to be placed in the order index
        "dropdown_options"  : 
        [
            {
                "name" : "OPTION 1 NAME",
                "value" : "OPTION 1 VALUE"
            },
            {
                "name" : "OPTION 2 NAME",
                "value" : "OPTION 2 VALUE"
            }
        ]
    },
	*/
	"extension_active" : 
    {
        "option_id"         : "extension_active", //option key to be setted in the storage.
        "alarm_id"          : null,
        "time_in_minutes"   : null,
        "title"             : "Extension active:",
        "type"              : "toggle", // || "input" || "button" || "dropdown"
        "RECOMENDED_VALUE"  : null,
        "value"             : { "active" : true }, // || "string" if input, button, dropdown.
        "time_type"         : null,
        "index"             : 1, //position of the option to be placed in the order index
        "dropdown_options"  : []
    },
	"random_tile_reveal" : 
    {
        "option_id"         : "random_tile_reveal", //option key to be setted in the storage.
        "alarm_id"          : null,
        "time_in_minutes"   : null,
        "title"             : "Random tile reveal:",
        "type"              : "toggle", // || "input" || "button" || "dropdown"
        "RECOMENDED_VALUE"  : null,
        "value"             : { "active" : true }, // || "string" if input, button, dropdown.
        "time_type"         : null,
        "index"             : 2, //position of the option to be placed in the order index
        "dropdown_options"  : []
    },
	"puzzle_grid_qty" : 
    {
        "option_id"         : "puzzle_grid_qty", //option key to be setted in the storage.
        "alarm_id"          : null,
        "time_in_minutes"   : null,
        "title"             : "Puzzle grid qty:",
        "type"              : "input", // || "input" || "button" || "dropdown"
        "RECOMENDED_VALUE"  : 20,
        "value"             : 5, // || "string" if input, button, dropdown.
        "time_type"         : null,
        "index"             : 3, //position of the option to be placed in the order index
        "dropdown_options"  : []
    },
	"ai_image_resolution" : 
    {
        "option_id"         : "ai_image_resolution", //option key to be setted in the storage.
        "alarm_id"          : null,
        "time_in_minutes"   : null,
        "title"             : "AI image resolution:",
        "type"              : "dropdown", // || "input" || "button" || "dropdown"
        "RECOMENDED_VALUE"  : "512x512",
        "value"             : "512x512", // || "string" if input, button, dropdown.
        "time_type"         : null,
        "index"             : 4, //position of the option to be placed in the order index
        "dropdown_options"  :
        [
            {
                "name" : "512 x 512",
                "value" : "512x512"
            },
            {
                "name" : "512 x 768",
                "value" : "512x768"
            },
            {
                "name" : "768 x 512",
                "value" : "768x512"
            }
        ]
    },
	"ai_image_style" : 
    {
        "option_id"         : "ai_image_style", //option key to be setted in the storage.
        "alarm_id"          : null,
        "time_in_minutes"   : null,
        "title"             : "AI image style:",
        "type"              : "dropdown", // || "input" || "button" || "dropdown"
        "RECOMENDED_VALUE"  : null,
        "value"             : "cinematic", // || "string" if input, button, dropdown.
        "time_type"         : null,
        "index"             : 5, //position of the option to be placed in the order index
        "dropdown_options"  :
		[
			{ "name": "No Style", "value": "no_style" },
			{ "name": "Pixel Art", "value": "pixel_art" },
		    { "name": "Concept Sketch", "value": "concept_sketch" },
		    { "name": "Painterly", "value": "painterly" },
		    { "name": "Oil Painting", "value": "oil_painting" },
		    { "name": "Painted Anime", "value": "painted_anime" },
		    { "name": "Casual Photo", "value": "casual_photo" },
		    { "name": "Cinematic", "value": "cinematic" },
		    { "name": "Digital Painting", "value": "digital_painting" },
		    { "name": "Concept Art", "value": "concept_art" },
		    { "name": "Disney 3d Character", "value": "disney_3d_character" },
		    { "name": "Disney 2d Character", "value": "disney_2d_character" },
		    { "name": "Disney Sketch", "value": "disney_sketch" }
		]
    }
};

GLOBALS[ "alarms" ] = 
{
	/*
	Check_license_system : 
	{
		"id" 				: "test_alarm_1",
		"storage_id" 		: "",
		"time_in_minutes" 	: 17
	}
	*/
};

GLOBALS[ "listeners" ] = //must match with the listeners key. 
{
	"START_APP" : 
	{
		click : async ( EVENT, TARGET_EL, DATA ) =>
		{
			/*
			disable_element ( EVENT.target.parentNode );

			status_header.set_text ( "Checking" );
			show_element ( status_header.element );
			change_element_background ( status_header.element, GLOBALS["status_colors"]["warning"] );
			
			const USER 			= document.querySelectorAll ( '[id="auth_user_input"]' )[0].getElementsByTagName("input")[0].value;
			const KEY 			= document.querySelectorAll ( '[id="auth_key_input"]' )[0].getElementsByTagName("input")[0].value;

			await delay ( 1000 );

			try 
			{
				await login ( USER, KEY );

				enable_element ( EVENT.target.parentNode );
			} 
			catch ( error ) 
			{
				// statements
				status_header.set_text ( error.message || "Failed to verify license" );
				show_element ( status_header.element );
				change_element_background ( status_header.element, GLOBALS["status_colors"]["off"] );
				console.log( error );

				enable_element ( EVENT.target.parentNode );
			};
			*/

			await set_storage ( { "start_app_confirmed" : true } );

			EVENT.stopPropagation();
		},
		mouseover : async ( EVENT, TARGET_EL, DATA ) => 
		{
			EVENT.target.classList.add ( "color-change-2x" );

			await delay (250);
			EVENT.target.classList.remove ( "color-change-2x" );

			EVENT.stopPropagation();
		}
	},
	"open_app" : 
	{
		click : ( EVENT, TARGET_EL, DATA ) =>
		{
			chrome.runtime.openOptionsPage ();

			EVENT.stopPropagation();
		},	
		mouseover : async ( EVENT, TARGET_EL, DATA ) => 
		{
			EVENT.target.classList.add ( "color-change-2x" );

			await delay (250);
			EVENT.target.classList.remove ( "color-change-2x" );

			EVENT.stopPropagation();
		}
	},
	"open_settings_popup" : 
	{
		click : ( EVENT, TARGET_EL, DATA ) =>
		{ 
			const SETTINGS_POPUP = document.getElementsByTagName ( "settings-popup" )[0];

			show_element ( SETTINGS_POPUP );
			EVENT.stopPropagation();
		}
	},
	"close_settings_popup" : //close ettings popup and saves settings.
	{
		click : async ( EVENT, TARGET_EL, DATA ) =>
		{ 
			hide_element ( EVENT.target.parentNode.offsetParent );
			EVENT.stopPropagation();
		},
		mouseover : async ( EVENT, TARGET_EL, DATA ) => 
		{
			EVENT.target.classList.add ( "color-change-2x" );

			await delay (250);
			EVENT.target.classList.remove ( "color-change-2x" );

			EVENT.stopPropagation();
		}
	},
	"show_tasks_logs_container" : 
	{
		click : ( EVENT, TARGET_EL, DATA ) => 
		{
			show_logs_container ();

			EVENT.stopPropagation();
		},
		mouseover : async ( EVENT, TARGET_EL, DATA ) => 
		{
			EVENT.target.classList.add ( "color-change-2x" );

			await delay (250);
			EVENT.target.classList.remove ( "color-change-2x" );

			EVENT.stopPropagation();
		}
	},
	"clear_all_tasks_logs" : 
	{
		click : ( EVENT, TARGET_EL, DATA ) => 
		{
			clear_saved_log ();

			EVENT.stopPropagation();
		},
		mouseover : async ( EVENT, TARGET_EL, DATA ) => 
		{
			EVENT.target.classList.add ( "color-change-2x" );

			await delay (250);
			EVENT.target.classList.remove ( "color-change-2x" );

			EVENT.stopPropagation();
		}	
	},
	"show_more_items_rows" : 
	{
		click : ( EVENT, TARGET_EL, DATA ) => 
		{
			show_ten_items_more ();

			disable_element_by_time ( EVENT.target, 1800 );

			EVENT.stopPropagation();
		},
		mouseover : async ( EVENT, TARGET_EL, DATA ) => 
		{
			EVENT.target.classList.add ( "color-change-2x" );

			await delay (250);
			EVENT.target.classList.remove ( "color-change-2x" );

			EVENT.stopPropagation();
		}	
	},
	"extension_state" : 
	{
		change : async ( EVENT, TARGET_EL, DATA ) => 
		{
			if ( EVENT.target.checked == true ) 
			{
				await set_storage ( { "extension_state" : {"active" : true} } );
			} 
			else 
			{
				await set_storage ( { "extension_state" : {"active" : false} } );
			};
			
			EVENT.stopPropagation();
		},
		mouseover : async ( EVENT, TARGET_EL, DATA ) => 
		{
			EVENT.target.classList.add ( "color-change-2x" );

			await delay (250);
			EVENT.target.classList.remove ( "color-change-2x" );

			EVENT.stopPropagation();
		}
	},
    "OPTIONS_SETTINGS_input" : //must match with the listener_id properties in the dom elements 
    {
        input : async ( EVENT, TARGET_EL, DATA ) => 
        {
            if ( DATA.option_id == "puzzle_grid_qty" && parseFloat(TARGET_EL.value) > parseFloat(DATA.RECOMENDED_VALUE) ) 
            {
                status_header.set_text ( `CAREFULL!! a value >= ${ DATA.RECOMENDED_VALUE }, can make the canvas and device slow, if not high end device.` );
                show_element ( status_header.element );
                change_element_background ( status_header.element, "red" );
            };

            if ( DATA.alarm_id != null ) 
            {
                if ( isNaN( TARGET_EL.value ) == false && TARGET_EL.value > 0 ) 
                {
                    const STORAGE_INFO = await get_storage( "OPTIONS" );

                    Object.values( STORAGE_INFO["OPTIONS"] ).filter((a)=>{ return a.option_id == DATA.option_id })[0].value = DATA.time_type == "seconds" ? TARGET_EL.value / 60 : TARGET_EL.value;
                    await set_storage( { "OPTIONS" : STORAGE_INFO["OPTIONS"] } );
                    message_to_background( "EDIT_ALARM_INTERVAL", { "ALARM_NAME" : DATA.alarm_id, "PERIOD_IN_MINUTES" : DATA.time_type == "seconds" ? TARGET_EL.value / 60 : TARGET_EL.value } );
                }
                else 
                {
                    status_header.set_text ( "Value must be a number > 0" );
                    show_element ( status_header.element );
                    change_element_background ( status_header.element, "red" );
                };
            }
            else 
            {
                const STORAGE_INFO = await get_storage( "OPTIONS" );

                Object.values( STORAGE_INFO["OPTIONS"] ).filter((a)=>{ return a.option_id == DATA.option_id })[0].value = DATA.time_type == "seconds" ? TARGET_EL.value / 60 : TARGET_EL.value;
                await set_storage( { "OPTIONS" : STORAGE_INFO["OPTIONS"] } );
            };
            EVENT.stopPropagation();
        },
        mouseover : ( EVENT, TARGET_EL, DATA ) => 
        {

            EVENT.stopPropagation();
        }
    },
	"OPTIONS_SETTINGS_toggle" : //must match with the listener_id properties in the dom elements 
	{
		click : async ( EVENT, TARGET_EL, DATA ) => 
		{
			const STORAGE_INFO = await get_storage( "OPTIONS" );

			Object.values( STORAGE_INFO["OPTIONS"] ).filter((a)=>{ return a.option_id == DATA.option_id })[0].value.active = EVENT.target.checked;

			await set_storage( { "OPTIONS" : STORAGE_INFO["OPTIONS"] } );

			EVENT.stopPropagation();
		},
		mouseover : ( EVENT, TARGET_EL, DATA ) => 
		{

			EVENT.stopPropagation();
		}
	},
	"OPTIONS_SETTINGS_button" : //must match with the listener_id properties in the dom elements 
	{
		change : async ( EVENT, TARGET_EL, DATA ) => 
		{
			console.log(EVENT.target)
			const STORAGE_INFO = await get_storage( "OPTIONS" );

			Object.values( STORAGE_INFO["OPTIONS"] ).filter((a)=>{ return a.option_id == DATA.option_id })[0].value = EVENT.target.value;
			
			await set_storage( { "OPTIONS" : STORAGE_INFO["OPTIONS"] } );
			EVENT.stopPropagation();
		},
		mouseover : ( EVENT, TARGET_EL, DATA ) => 
		{

			EVENT.stopPropagation();
		}
	},
	"OPTIONS_SETTINGS_dropdown" : //must match with the listener_id properties in the dom elements 
	{
		change : async ( EVENT, TARGET_EL, DATA ) => 
		{
			console.log(EVENT.target)
			const STORAGE_INFO = await get_storage( "OPTIONS" );

			Object.values( STORAGE_INFO["OPTIONS"] ).filter((a)=>{ return a.option_id == DATA.option_id })[0].value = EVENT.target.value;
			
			await set_storage( { "OPTIONS" : STORAGE_INFO["OPTIONS"] } );

		    if ( DATA.option_id == "ai_image_resolution" && TARGET_EL.value != DATA.RECOMENDED_VALUE ) 
		    {
		        status_header.set_text ( `Consider that setting higher res of Image will take more time to generate.` );
		        show_element ( status_header.element );
		        change_element_background ( status_header.element, "orange" );
		    }
			else 
			{
				hide_element ( status_header.element );
			};
			EVENT.stopPropagation();
		},
		mouseover : ( EVENT, TARGET_EL, DATA ) => 
		{

			EVENT.stopPropagation();
		}
	},
	"perchance_user_token_verification" : //must match with the listener_id properties in the dom elements 
	{
		click : async ( EVENT, TARGET_EL, DATA ) => 
		{
			disable_element( TARGET_EL );
			status_header.set_text ( "Verifying." );
			show_element ( status_header.element );
			change_element_background ( status_header.element, "purple" );
			await message_to_background("START_TOKEN_VALIDATION_FLOW");
			enable_element( TARGET_EL );
			EVENT.stopPropagation();
		},
		mouseover : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "drop-shadow(2px 4px 6px gray)";
			EVENT.stopPropagation();
		},
		mouseleave : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "none";
			EVENT.stopPropagation();
		}
	},
	"ai_image_prompt_input" : //must match with the listener_id properties in the dom elements 
	{
		input : ( EVENT, TARGET_EL, DATA ) => 
		{
			set_storage( { "last_ai_image_prompt_input" : TARGET_EL.value } );

			EVENT.stopPropagation();
		},
		mouseover : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "drop-shadow(2px 4px 6px gray)";
			EVENT.stopPropagation();
		},
		mouseleave : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "none";
			EVENT.stopPropagation();
		}
	},
	"test_ai_image_prompt" : //must match with the listener_id properties in the dom elements 
	{
		click : async ( EVENT, TARGET_EL, DATA ) => 
		{
			disable_element( TARGET_EL );

			let STORAGE_INFO = await get_storage( ["perchance_data", "OPTIONS", "PERCHANCE_API_USE_CREDENTIALS"] );
			const PROMPT_DATA = { "description" : document.querySelector('[listener_id="ai_image_prompt_input"]').value, "negative" : "" };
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
					"SHOW_STATUS_ALERT_CONTEXT" : "POPUP_CONTEXT",
					"PERCHANCE_API_USE_CREDENTIALS" : STORAGE_INFO["PERCHANCE_API_USE_CREDENTIALS"] 
				} 
			)));

			switch ( AI_IMAGE_DATA.success ) 
			{
				case true:
					try 
					{
						console.log( AI_IMAGE_DATA );
						show_ai_image_result( AI_IMAGE_DATA.url, AI_IMAGE_DATA );	
					} 
					catch( ERROR ) 
					{
						console.log( ERROR.message );

						status_header.set_text ( ERROR.message );
						show_element ( status_header.element );
						change_element_background ( status_header.element, "red" );
					}
					break;

				case false:

					break;

				default:
					break;
			};

			enable_element( TARGET_EL );
			EVENT.stopPropagation();
		},
		mouseover : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "drop-shadow(2px 4px 6px gray)";
			EVENT.stopPropagation();
		},
		mouseleave : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "none";
			EVENT.stopPropagation();
		}
	},
	"close_ai_image_result_displayer" : //must match with the listener_id properties in the dom elements 
	{
		click : ( EVENT, TARGET_EL, DATA ) => 
		{
			hide_ai_image_result();
			EVENT.stopPropagation();
		},
		mouseover : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "drop-shadow(2px 4px 6px gray)";
			EVENT.stopPropagation();
		},
		mouseleave : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "none";
			EVENT.stopPropagation();
		}
	},
	"download_ai_image_result" : //must match with the listener_id properties in the dom elements 
	{
		click : ( EVENT, TARGET_EL, DATA ) => 
		{	
			const FILE_URL = document.querySelector( '[id="ai_image_result_displayer"] img' ).src;
			const FILE_EXTENSION = JSON.parse(document.querySelector('[id="ai_image_result_displayer"] img').getAttribute("data")).data.fileExtension;

			download_file( FILE_URL, `${ GLOBALS.extension_name }_ai_result_${ Date.now() }`, FILE_EXTENSION );
			EVENT.stopPropagation();
		},
		mouseover : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "drop-shadow(2px 4px 6px gray)";
			EVENT.stopPropagation();
		},
		mouseleave : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "none";
			EVENT.stopPropagation();
		}
	},
	"download_history_image_list_item" : //must match with the listener_id properties in the dom elements 
	{
		click : ( EVENT, TARGET_EL, DATA ) => 
		{
			DATA = JSON.parse(TARGET_EL.getAttribute("data"));

			download_file( DATA.url, `${ GLOBALS.extension_name }_ai_result_${ Date.now() }`, "png" );
			EVENT.stopPropagation();
		},
		mouseover : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "drop-shadow(2px 4px 6px gray)";
			EVENT.stopPropagation();
		},
		mouseleave : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "none";
			EVENT.stopPropagation();
		}
	},
	"remove_image" : //must match with the listener_id properties in the dom elements 
	{
		click : async ( EVENT, TARGET_EL, DATA ) => 
		{
			const DISPLAYED_AI_IAMGES = (await get_storage("displayed_ai_iamges")).displayed_ai_iamges;
			
			DATA = JSON.parse(TARGET_EL.getAttribute("data"));

			delete DISPLAYED_AI_IAMGES[ DATA.id ];

			set_storage( { "displayed_ai_iamges" : DISPLAYED_AI_IAMGES } );
			EVENT.stopPropagation();
		},
		mouseover : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "drop-shadow(2px 4px 6px gray)";
			EVENT.stopPropagation();
		},
		mouseleave : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "none";
			EVENT.stopPropagation();
		}
	},
	"download_generated_image" : //must match with the listener_id properties in the dom elements 
	{
		click : async ( EVENT, TARGET_EL, DATA ) => 
		{
			const download_generated_image = Object.values((await get_storage( "displayed_ai_iamges" )).displayed_ai_iamges)[0];

			download_file( download_generated_image.url, `${ GLOBALS.extension_name }_ai_result_${ Date.now() }`, "png" );
			EVENT.stopPropagation();
		},
		mouseover : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "drop-shadow(2px 4px 6px gray)";
			EVENT.stopPropagation();
		},
		mouseleave : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "none";
			EVENT.stopPropagation();
		}
	},
	"quit_embeed_popup" : //must match with the listener_id properties in the dom elements 
	{
		click : ( EVENT, TARGET_EL, DATA ) => 
		{
			stop_observing_chess_table_pieces_changes();
			//stop_observing_for_dialog_content_game_setup();
			remove_embeed_popup_container_component();
			EVENT.stopPropagation();
		},
		mouseover : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "drop-shadow(2px 4px 6px gray)";
			EVENT.stopPropagation();
		},
		mouseleave : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "none";
			EVENT.stopPropagation();
		}
	},
	"shuffle_image" : //must match with the listener_id properties in the dom elements 
	{
		click : ( EVENT, TARGET_EL, DATA ) => 
		{
			PUZZLE.unsolve();
			EVENT.stopPropagation();
		},
		mouseover : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "drop-shadow(2px 4px 6px gray)";
			EVENT.stopPropagation();
		},
		mouseleave : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "none";
			EVENT.stopPropagation();
		}
	},
	"get_new_image" : //must match with the listener_id properties in the dom elements 
	{
		click : async ( EVENT, TARGET_EL, DATA ) => 
		{
			disable_element( TARGET_EL );
			await get_ai_image_for_puzzle();
			await delay(30);
			await set_image_displayer(); 
			await delay(10);
			PUZZLE.hide_all_tiles();
			stop_observing_chess_table_pieces_changes();
			start_observing_chess_table_pieces_changes();
			//PUZZLE.unsolve();
			enable_element( TARGET_EL );
			EVENT.stopPropagation();
		},
		mouseover : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "drop-shadow(2px 4px 6px gray)";
			EVENT.stopPropagation();
		},
		mouseleave : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "none";
			EVENT.stopPropagation();
		}
	},
	"auto_solve_puzzle" : //must match with the listener_id properties in the dom elements 
	{
		click : ( EVENT, TARGET_EL, DATA ) => 
		{
			const AUTO_SOLVE_DELAY = 50;

			status_header.set_text ( "Auto solving puzzle, please do not reclick Auto Solve untill current try be done." );
			show_element ( status_header.element );
			change_element_background ( status_header.element, "purple" );
			PUZZLE.auto_solve( AUTO_SOLVE_DELAY );
			EVENT.stopPropagation();
		},
		mouseover : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "drop-shadow(2px 4px 6px gray)";
			EVENT.stopPropagation();
		},
		mouseleave : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "none";
			EVENT.stopPropagation();
		}
	},
	"reveal_all_tiles" : //must match with the listener_id properties in the dom elements 
	{
		click : async ( EVENT, TARGET_EL, DATA ) => 
		{
			const TILE_REVEAL_DELAY = 50
			const RANDOM_TILE_REVEAL_OPTION = (await get_storage( "OPTIONS" )).OPTIONS.random_tile_reveal.value.active;

			PUZZLE.reveal_all_tiles( RANDOM_TILE_REVEAL_OPTION, TILE_REVEAL_DELAY );
			EVENT.stopPropagation();
		},
		mouseover : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "drop-shadow(2px 4px 6px gray)";
			EVENT.stopPropagation();
		},
		mouseleave : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "none";
			EVENT.stopPropagation();
		}
	}
	/*
	"your_listener_id" : //must match with the listener_id properties in the dom elements 
	{
		click : ( EVENT, TARGET_EL, DATA ) => 
		{
			
			EVENT.stopPropagation();
		},
		mouseover : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "drop-shadow(2px 4px 6px gray)";
			EVENT.stopPropagation();
		},
		mouseleave : ( EVENT, TARGET_EL, DATA ) => 
		{
			TARGET_EL.style.filter = "none";
			EVENT.stopPropagation();
		}
	}
	*/
};	

GLOBALS["AI_IMAGE_STYLES"] = 
{
	generate_html_options : () => 
	{
	    let INNER_HTML = ``;
	    const AI_IMAGE_STYLES_ = Object.keys( GLOBALS["AI_IMAGE_STYLES"] );

	    AI_IMAGE_STYLES_.shift();

	    for ( let ai_image_style_name of AI_IMAGE_STYLES_ ) 
	    {
	      INNER_HTML += `\n<option value="${ ai_image_style_name }"> ${ ai_image_style_name.split("_").join(" ").replace(/\b\w/g, char => char.toUpperCase()) } </option>`
	    };

	    return INNER_HTML;
	},

    pixel_art: function(input) 
    {
        const prompt = 
        [
            input.description.length > 40 ? "(pixel art), " : "",
            input.description,
            "best pixel art, neo-geo graphical style, retro nostalgic masterpiece, 128px, 16-bit pixel art",
            input.description.length < 10 ? "of " + input.description : "",
            "2D pixel art style, adventure game pixel art, inspired by the art style of hyper light drifter, masterful dithering, superb composition, beautiful palette, exquisite pixel detail"
        ].join(' ');

        const negative = 
        [
            input.negative,
            "glitched, deep fried, jpeg artifacts, out of focus, gradient, soft focus, low quality, poorly drawn, blur, grainy fabric texture, text, bad art, boring colors, blurry platformer screenshot"
        ].join(', ');

        const meta_tags = 
        {
            pixelArt: 90,
            vintage: 70
        };

        const DATA = 
        {
            prompt,
            negative,
            meta_tags
        };

        return DATA;
    },

    concept_art: ( input ) => 
    {
        const prompt = 
        [
            input.description,
            "concept art, digital art, illustration, inspired by wlop style, 8k, fine details, sharp, very detailed, high resolution, masterpiece"
        ].join(', ');

        const negative = 
        [
            input.negative,
            "low-quality, deformed, text, poorly drawn, worst quality, blurry"
        ].join(', ');

        const meta_tags = 
        {
            painting: 50,
            landscape: 70
        };

         
        const DATA = 
        {
            prompt,
            negative,
            meta_tags
        };

        return DATA;
    },

    oil_painting: ( input ) => 
    {
        const prompt = 
        [
            "breathtaking alla prima oil painting,",
            input.description,
            "close up, (alla prima style:1.3), oil on linen, painterly oil on canvas, thick paint, painted by Ilya Repin, by John Singer Sargent, by Edouard Manet, by Mary Cassatt, trending on artstation, highly detailed, beautifully composed, detailed brushstrokes, high quality, highly detailed"
        ].join(' ');

        const negative = 
        [
            input.negative,
            "worst quality, poorly drawn, bad art, bad composition, deformed, bad anatomy, bad lighting, boring, (watercolor), (acrylic painting)"
        ].join(', ');

        const meta_tags = 
        {
            painting: 95,
            landscape: 55,
            oil_painting: 100,
            drawing: 55
        };

         
        const DATA = 
        {
            prompt,
            negative,
            meta_tags
        };

        return DATA;
    },

    concept_sketch: ( input ) => 
    {
        const prompt = `black and white technical drawing showcasing {a} ${input.description}, annotation details, masterpiece black and white, pencil strokes, annotated technical concept art sketch, pencil texture`;
        const negative = input.negative;
        const meta_tags = 
        {
            sketch: 75,
            comic: 50,
            drawing: 75
        };

         
        const DATA = 
        {
            prompt,
            negative,
            meta_tags
        };

        return DATA;
    },

    painterly: ( input ) => 
    {
        const prompt = `painterly digital painting, ${input.description}, digital painting by Ilya Kuvshinov with painterly brush strokes, by Ilya Kuvshinov, painterly masterpiece`;
        const negative = `brush, ${input.negative}, bad 3D render, (holding paintbrush), easel, bad photo, bad art, boring, bad 3D render`;
        const meta_tags = 
        {
            painting: 85,
            landscape: 65,
            digital_painting: 95,
            drawing: 45
        };

         
        const DATA = 
        {
            prompt,
            negative,
            meta_tags
        };

        return DATA;
    },

    painted_anime: ( input ) => 
    {
        const prompt = 
        [
            /(\b(male|man)\b)/i.test(input.description)
                ? input.description.replace(/\b(male|man)\b/i, "(male, masculine, masc, male)")
                : input.description,
            "art by atey ghailan, painterly anime style at pixiv, art by kantoku, in art style of redjuice/necömi/rella/tiv pixiv collab, your name anime art style, masterpiece digital painting, exquisite lighting and composition, inspired by wlop art style, 8k, sharp, very detailed, high resolution, illustration ^2",
            `painterly anime artwork, ${input.negative}, masterpiece, fine details, breathtaking artwork, painterly art style, high quality, 8k, very detailed, high resolution, exquisite composition and lighting`
        ].join(', ');

        const negative = 
        [
            `(worst quality, low quality, blurry:1.3), ${input.negative}, low-quality, deformed, text, poorly drawn`,
            /\bmale\b/i.test(input.description) ? ", female, feminine, fem, female" : "",
            `${input.negative}, (worst quality, low quality, blurry:1.3), black and white, low-quality, deformed, text, poorly drawn, bad art, bad anatomy, bad lighting, disfigured, faded, blurred face`
        ].join(', ');

        const meta_tags = 
        {
            anime: 100,
            painting: 100,
            painted_anime: 100,
            drawing: 55,
            cartoon: 50
        };

         
        const DATA = 
        {
            prompt,
            negative,
            meta_tags
        };

        return DATA;
    },

    casual_photo: ( input ) => 
    {
        const prompt = `${input.description}, casual photo`;
        const negative = `${input.negative}, bad photo, bad lighting, high production value, unnatural studio lighting, commercial photoshoot, photoshopped, terrible photo, disfigured`;
        const meta_tags = 
        {
            photo: 98,
            casual_photo: 100,
            portrait: 80
        };

         
        const DATA = 
        {
            prompt,
            negative,
            meta_tags
        };

        return DATA;
    },

    cinematic: ( input ) => 
    {
        const prompt = 
        [
            input.description,
            "cinematic shot, dynamic lighting, 75mm, Technicolor, Panavision, cinemascope, sharp focus, fine details, 8k, HDR, realism, realistic, key visual, film still, cinematic color grading, depth of field"
        ].join(', ');

        const negative = 
        [
            input.negative,
            "bad lighting, low-quality, deformed, text, poorly drawn, holding camera, bad art, bad angle, boring, low-resolution, worst quality, bad composition, disfigured"
        ].join(', ');

        const meta_tags = 
        {
            photo: 100,
            portrait: 85,
            render: 70,
            cinematic: 100
        };

         
        const DATA = 
        {
            prompt,
            negative,
            meta_tags
        };

        return DATA;
    },

    digital_painting: ( input ) => 
    {
        const prompt = 
        [
            input.description,
            "breathtaking digital art, trending on artstation, by atey ghailan, by greg rutkowski, by greg tocchini, by james gilleard, 8k, high resolution, best quality"
        ].join(', ');

        const negative = 
        [
            input.negative,
            "low-quality, deformed, signature watermark text, poorly drawn"
        ].join(', ');

        const meta_tags = 
        {
            painting: 90,
            landscape: 70,
            digital_painting: 100,
            drawing: 60
        };

         
        const DATA = 
        {
            prompt,
            negative,
            meta_tags
        };

        return DATA;
    },

    disney_3d_character: ( input ) => 
    {
        const prompt = 
        [
            "3D cartoon Disney character portrait render.",
            input.description,
            "bokeh, 4k, highly detailed, Pixar render, CGI Animation, Disney, cute big circular reflective eyes, dof, (cinematic film), Disney realism, subtle details, breathtaking Pixar short, fine details, close up, sharp focus, HDR, Disney-style octane render, incredible composition, superb lighting and detail,",
            input.description
        ].join(' ');

        const negative = 
        [
            input.negative,
            "worst quality, poorly drawn, bad art, boring, deformed, bad composition, crappy artwork, bad lighting"
        ].join(', ');

        const meta_tags = 
        {
            disney: 95,
            render: 80,
            portrait: 75,
            cartoon: 90
        };

         
        const DATA = 
        {
            prompt,
            negative,
            meta_tags
        };

        return DATA;
    },

    disney_2d_character: ( input ) => 
    {
        const prompt = 
        [
            "2D cartoon Disney character digital art of",
            input.description,
            ". superb linework, classic 2D Disney style art, close-up, inspired by the art styles of Glen Keane and Aaron Blaise, Disney-style character concept with a Disney-style face, (trending on artstation), Disney-style version of",
            input.description
        ].join(' ');

        const negative = 
        [
            input.negative,
            "bad 3D render, bad 3D shadowing, worst quality, poorly drawn, low-resolution render, bad colors, a photo, terrible art, text, logo, bad composition, bad lighting, disfigured, deformed, bad anatomy, crappy educational infographic cartoon, bad 3D render, black and white photo"
        ].join(', ');

        const meta_tags = 
        {
            disney: 90,
            portrait: 75,
            cartoon: 100,
            comic: 80,
            drawing: 75
        };

         
        const DATA = 
        {
            prompt,
            negative,
            meta_tags
        };

        return DATA;
    },

    disney_sketch: ( input ) => 
    {
        const prompt = 
        [
            "Glen Keane character concept art (black and white) pencil sketch of",
            input.description,
            ". (rough pencil sketch by Glen Keane:1.2), rough pencil sketch, close up, loose Disney-style character concept art sketch, (nice sketchy pencil strokes), Disney character design sketch, pencil texture, a concept art pencil sketch of",
            input.description,
            ", (by Glen Keane:1.3)"
        ].join(' ');

        const negative = 
        [
            input.negative,
            "a photo, photorealistic style, with color, (a bad photo), bad digital art, bad 3D render, gradient, overly detailed, high contrast, bloom, a color photo, smooth shading, hilariously bad drawings, bad anatomy, bad art, 3D, a photo, soft shadows, lot of color"
        ].join(', ');

        const meta_tags = 
        {
            disney: 90,
            cartoon: 85,
            sketch: 80,
            comic: 80,
            drawing: 70
        };

         
        const DATA = 
        {
            prompt,
            negative,
            meta_tags
        };

        return DATA;
    },

    no_style: ( input ) => 
    {
        const prompt = input.description;
        const negative = input.negative;
        const meta_tags = {};
        const DATA = 
        {
            prompt,
            negative,
            meta_tags
        };

        return DATA;
    }
};