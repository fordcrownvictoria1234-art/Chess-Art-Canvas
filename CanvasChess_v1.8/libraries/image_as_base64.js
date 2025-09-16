function read_file ( STREAM ) 
{
    return new Promise 
    (
        ( RESOLVE, REJECT ) => 
        {
            const reader = new FileReader();

            reader.onloadend = () =>
            {
                const content = 
                {
                    base64      : reader.result,
                    binaryBlob  : atob ( reader.result.split ( ',' )[ 1 ] )
                };

                RESOLVE ( content );
            };

            reader.readAsDataURL ( STREAM );
        }
    );
};
async function image_as_base64 ( URL, INCLUDE_CREDENTIALS=false ) 
{
    try 
    {
        const REQUEST = 
        {
            "method"            : "GET",
            "url"               : URL,
            "include_credentials" : INCLUDE_CREDENTIALS,
            "response_type"     : "blob",
            "headers_arr"       : 
            [
                {
                    "key" : "accept",
                    "value" : "text/html,application/xhtml+xml,application/xml;q=0.9,image/avif,image/webp,image/apng,*/*;q=0.8,application/signed-exchange;v=b3;q=0.7"
                }
            ]
        };
        const XHR = await make_xhr ( REQUEST );
        
        if ( XHR.status >= 200 && XHR.status < 399 ) 
        {
            const NEW_CONTENT = await read_file ( XHR.response );

            console.log(NEW_CONTENT)

            return NEW_CONTENT;
        };    
    } 
    catch ( ERROR ) 
    {
        console.log( ERROR );
    }
};