---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 7744d5bbc9aedd77a6f2d99809d306fc43eac4353e3e32b28b81055d0c596d39
title: AuthTokens | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/webdataconnector/reference/types/app.AuthTokens.md
canonical_url: https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/types/app.AuthTokens.html
source_site: help.tableau.com
content_type: documentation
content_hash: 0794a46b2f9d8e57f5da5a44497b93a76df59d674eedd6a103218861eca81373
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/index.html)
- [app](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/modules/app.html)
- [AuthTokens](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/types/app.AuthTokens.html)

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