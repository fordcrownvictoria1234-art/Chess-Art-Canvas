function file_to_blob ( BLOB, FILENAME, EXTENSION ) 
{
    const link = document.createElement ( 'a' );

    link.download = `${ FILENAME }.${ EXTENSION }`;
    link.href     = URL.createObjectURL ( BLOB );
    link.click ();

    URL.revokeObjectURL ( link.href );
};

async function fetch_file ( URL ) {
    const XHR = await make_xhr 
    (
        {
            "method"          : "GET",
            "response_type"   : "blob",
            "url"             : URL
        }
    );

    if ( XHR.status >= 200 && XHR.status < 399 ) 
    {
        const file_stream = XHR.response;

        return file_stream;
    };
};

function download_file ( URL, FILENAME, EXTENSION )  
{       
    return new Promise
    (
        async ( RESOLVE, REJECT ) => 
        {
            const FILE_BLOB_DATA_STREAM = await fetch_file( URL );

            if ( FILE_BLOB_DATA_STREAM ) 
            {
                file_to_blob( FILE_BLOB_DATA_STREAM, FILENAME, EXTENSION );
            }; 
        }
    );
};