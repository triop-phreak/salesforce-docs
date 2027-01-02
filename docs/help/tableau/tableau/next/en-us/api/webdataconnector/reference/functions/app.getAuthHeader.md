---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 27df9d301076420b3faa5112c114741c0104235ce43d7b25d9994bb7ac3ba52d
title: getAuthHeader | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/webdataconnector/reference/functions/app.getAuthHeader.md
canonical_url: https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/functions/app.getAuthHeader.html
source_site: help.tableau.com
content_type: documentation
content_hash: a6ceeb388e5efd1740f66c3018a6043f0912d7c9710432ba3450b332901aca00
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/index.html)
- [app](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/modules/app.html)
- [getAuthHeader](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/functions/app.getAuthHeader.html)

# Function getAuthHeader

- getAuthHeader(token, prefix?): [AuthHeader](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/types/app.AuthHeader.html)[](#getAuthHeader)
- Generates an authentication header using the provided token and optional prefix.
    
    #### Parameters
    
    - ##### token: string
        
        The token used for authentication.
    - ##### prefix: string = 'Bearer'
        
        The prefix to be added before the token (default is 'Bearer').
    
    #### Returns [AuthHeader](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/types/app.AuthHeader.html)
    
    The authentication header.
    
    #### Example
    
    ```
    //Generating a custom prefix token headerconst token = 'your-custom-token';const customPrefix = 'Custom';const header = getAuthHeader(token, customPrefix);// header will be: { Authorization: 'Custom your-custom-token' }
    ```

### Settings

#### Member Visibility

- Inherited

#### Theme

OSLightDark

Generated using [TypeDoc](https://typedoc.org/)