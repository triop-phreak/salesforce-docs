---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: a9cacfabb05cfdd4609335c783f45317f5966c01b2faa90bdbb9a0cc60c6b49a
title: AuthHeader | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/webdataconnector/reference/types/app.AuthHeader.md
canonical_url: https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/types/app.AuthHeader.html
source_site: help.tableau.com
content_type: documentation
content_hash: 91fc09d2d32a04b74b6b29673092d00c48d061f18552cf648e80368855d056fc
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/index.html)
- [app](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/modules/app.html)
- [AuthHeader](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/types/app.AuthHeader.html)

# Type alias AuthHeader

AuthHeader: {  
    Authorization?: string;  
}

Represents an authentication header for making authorized HTTP requests.

#### Type declaration

- ##### `Optional` Authorization?: string

#### Example

```ts
const authHeader: AuthHeader = {  Authorization: 'Bearer <token>',}// Usage in an HTTP requestconst requestOptions: RequestOptions = {  headers: authHeader,  // other request options...}
```

### Settings

#### Member Visibility

- Inherited

#### Theme

OSLightDark

Generated using [TypeDoc](https://typedoc.org/)