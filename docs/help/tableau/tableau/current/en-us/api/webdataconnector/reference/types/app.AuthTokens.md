---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: f216fbe6462e8aa76ae50d815eeeefff29d00fae628acf977f1da9d15fad2a9d
title: AuthTokens | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/reference/types/app.AuthTokens.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/app.AuthTokens.html
source_site: help.tableau.com
content_type: documentation
content_hash: e56d617e52ade889e1b6c4cb212d2d75aa975e3ade5fb1e2b298d5b37c652639
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/current/api/webdataconnector/en-us/reference/index.html)
- [app](https://help.tableau.com/current/api/webdataconnector/en-us/reference/modules/app.html)
- [AuthTokens](https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/app.AuthTokens.html)

# Type alias AuthTokens

AuthTokens: {  
    accessToken: string;  
    headers: {  
        \[key: string\]: string;  
    };  
}

Represents authentication tokens containing an access token and additional headers.

#### Type declaration

- ##### accessToken: string
- ##### headers: {  
        \[key: string\]: string;  
    }
    
    - ##### \[key: string\]: string

#### Example

```ts
const authTokens: AuthTokens = {  accessToken: 'your_access_token',  headers: {    'Custom-Header': 'value',    // other headers...  },}// Usage in an HTTP requestconst requestOptions: RequestOptions = {  headers: { ...authTokens.headers, Authorization: `Bearer ${authTokens.accessToken}` },  // other request options...}
```

### Settings

#### Member Visibility

- Inherited

#### Theme

OSLightDark

Generated using [TypeDoc](https://typedoc.org/)