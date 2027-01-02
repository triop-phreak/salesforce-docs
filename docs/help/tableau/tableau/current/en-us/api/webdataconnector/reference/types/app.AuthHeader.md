---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 43a57a546765e211a0c9d32a7a6c7017ecaa6dba02f0e63efe506e2c6bbffcfa
title: AuthHeader | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/reference/types/app.AuthHeader.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/app.AuthHeader.html
source_site: help.tableau.com
content_type: documentation
content_hash: 65071e10fa8b928f26354343cc2d4e164abd9288862f93af138aeed5d7de4a40
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/current/api/webdataconnector/en-us/reference/index.html)
- [app](https://help.tableau.com/current/api/webdataconnector/en-us/reference/modules/app.html)
- [AuthHeader](https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/app.AuthHeader.html)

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