
async function perchance_api_verify_user( WINDOW_THREAD, CACHED_BUST=Math.random(), INCLUDE_CREDENTIALS=false, TOKEN ) 
{
    const REQUEST = 
    {
        "url" : "https://image-generation.perchance.org" + `/api/verifyUser?thread=${ WINDOW_THREAD }&__cacheBust=${ CACHED_BUST }`,
        "method" : "GET",
        "include_credentials" : INCLUDE_CREDENTIALS
    };

    if ( TOKEN ) 
        REQUEST.url += `&token=${ TOKEN }`;

    const XHR = await make_xhr( REQUEST );

    return XHR;
};

async function perchance_get_user_queue_position( USER_KEY, REQUEST_ID=Math.random(), CACHED_BUST=Math.random(), INCLUDE_CREDENTIALS=false ) 
{
    const REQUEST = 
    {
        "url" : "https://image-generation.perchance.org" + `/api/getUserQueuePosition?userKey=${ USER_KEY }&requestId=${ CACHED_BUST }&__cacheBust=${ CACHED_BUST }`,
        "method" : "GET",
        "include_credentials" : INCLUDE_CREDENTIALS
    };
    const XHR = await make_xhr( REQUEST );

    return XHR;

    /*
        {
            "status": "success",
            "position": 0,
            "total": 54,
            "havingTechnicalDifficulties": false
        }
    */
};

async function get_access_code_for_ad_powered_stuff( CACHED_BUST=Math.round(Date.now()/(1000*60*10)), INCLUDE_CREDENTIALS=false ) 
{
    const REQUEST = 
    {
        "url" : "https://perchance.org" + `/api/getAccessCodeForAdPoweredStuff?__cacheBust=${ CACHED_BUST }`,
        "method" : "GET",
        "include_credentials" : INCLUDE_CREDENTIALS
    };
    const XHR = await make_xhr( REQUEST );

    return XHR;
};

async function perchance_generate_image ( USER_KEY, AD_ACCESS_CODE, REQUEST_ID=Math.random(), CACHED_BUST=Math.random(), PROMPT_TEXT, SEED=-1, RESOLUTION="512x768", GUIDANCE_SCALE=7, NEGATIVE_PROMPT, CHANNEL="ai-pixel-art-generator", SUB_CHANNEL="public", INCLUDE_CREDENTIALS=false ) 
{
    const PARAMS = 
    `
        prompt=${ encodeURIComponent( PROMPT_TEXT ) }

        &seed=${ SEED }

        &resolution=${ RESOLUTION }

        &guidanceScale=${ GUIDANCE_SCALE }

        &negativePrompt=${ encodeURIComponent( NEGATIVE_PROMPT ) }

        &channel=${ CHANNEL }

        &subChannel=${ SUB_CHANNEL }

        &userKey=${ USER_KEY }

        &adAccessCode=${ AD_ACCESS_CODE }

        &requestId=${ REQUEST_ID }

        &__cacheBust=${ CACHED_BUST }
    `;
    const REQUEST = 
    {
        "url" : "https://image-generation.perchance.org" + "/api/generate?" + PARAMS.split("\n").join("").split("        ").join(""),
        "method" : "POST",
        "include_credentials" : INCLUDE_CREDENTIALS
    };
    const XHR = await make_xhr( REQUEST );

    //console.log(PARAMS.split("\n").join("").split("        ").join(""))

    return XHR;
};