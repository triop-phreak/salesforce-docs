---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3186ddfaea5f6887a3eefb1d46aa8e6c6bca108ea98fd9d8f4d10cb559125b79
title: getBasicAuthHeader | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/reference/functions/app.getBasicAuthHeader.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/reference/functions/app.getBasicAuthHeader.html
source_site: help.tableau.com
content_type: documentation
content_hash: f154a8ef7a0ea456622217d5304a1c53465f9ee2f987edb630b657e2d56f0283
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/current/api/webdataconnector/en-us/reference/index.html)
- [app](https://help.tableau.com/current/api/webdataconnector/en-us/reference/modules/app.html)
- [getBasicAuthHeader](https://help.tableau.com/current/api/webdataconnector/en-us/reference/functions/app.getBasicAuthHeader.html)

# Function getBasicAuthHeader

- getBasicAuthHeader(username, password): [AuthHeader](https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/app.AuthHeader.html)[](#getBasicAuthHeader)
- Generates a Basic authentication header using the provided username and password.
    
    #### Parameters
    
    - ##### username: string
        
        The username for authentication.
    - ##### password: string
        
        The password for authentication.
    
    #### Returns [AuthHeader](https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/app.AuthHeader.html)
    
    The Basic authentication header.
    
    #### Example
    
    ```
    // Generating a Basic authentication headerconst username = 'yourUsername';const password = 'yourPassword';const basicAuthHeader = getBasicAuthHeader(username, password);console.log(basicAuthHeader);// Output will be: { Authorization: 'Basic base64EncodedString' }
    ```

### Settings

#### Member Visibility

- Inherited

#### Theme

OSLightDark

Generated using [TypeDoc](https://typedoc.org/)