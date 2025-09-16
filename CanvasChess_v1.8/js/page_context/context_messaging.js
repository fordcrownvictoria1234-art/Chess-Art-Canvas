function print_response ( response ) 
{
    if ( response ) 
    {
        console.log( response );
    };
};

function message_to_background ( method, payload ) 
{
    const com = 
    {
        method  : method,
        payload : payload
    };
    const RESPONSE = new Promise 
    (
        ( RESOLVE, REJ ) => 
        {
            chrome.runtime.sendMessage 
            ( 
                com, 
                ( RESPONSE_GOTTEN ) => 
                {
                    RESOLVE ( RESPONSE_GOTTEN );
                    //print_response ( RESPONSE_GOTTEN );
                } 
            );
        }
    );

    return RESPONSE;
};

function handle_request ( message, sender, sendResponse ) 
{
    const method    = message.method;
    const payload   = message.payload; 

    switch ( method ) 
    {
        case "SHOW_TOKEN_VERIFICATION_UI" :
            sendResponse("ok");
            show_token_verification_ui();
            break;

        case "HIDE_TOKEN_VERIFICATION_UI" :
            sendResponse("ok");
            hide_token_verification_ui();
            break;

        case "SHOW_STATUS_HEADER" :
            sendResponse("ok");
            status_header.set_text ( payload["text"] );
            show_element ( status_header.element );
            change_element_background ( status_header.element, payload["status_color"] );
            break;
            
        case "HIDE_STATUS_HEADER" :
            sendResponse("ok");
            hide_element ( status_header.element );
            break;
    };

    return true;
};

chrome.runtime.onMessage.addListener ( handle_request );