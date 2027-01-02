---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 63ea0f8eaa45586ceb2388b369b0b7042948e2c807f877988ce9255fefbfe87d
title: SecretsType | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: next
locale: en-us
portal_url: https://docs.salesforce.com/tableau/next/en-us/api/webdataconnector/reference/types/app.SecretsType.md
canonical_url: https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/types/app.SecretsType.html
source_site: help.tableau.com
content_type: documentation
content_hash: 2061165945514a0b8f98c84202ae63040c5ac8eb82c942cb686f1bd96ba13fa0
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/index.html)
- [app](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/modules/app.html)
- [SecretsType](https://help.tableau.com/v0.0/api/webdataconnector/en-us/reference/types/app.SecretsType.html)

# Type alias SecretsType

SecretsType: Record<string, string | string\[\] | undefined\>

Represents a collection of secrets with string keys and values.

#### Example

```ts
const secrets: SecretsType = {  accessToken: 'access_Token',  refreshToken: 'refresh_Token',  // other secrets...}// Usage to retrieve a secret valueconst { accessToken, refreshToken } = secrets
```

### Settings

#### Member Visibility

- Inherited

#### Theme

OSLightDark

Generated using [TypeDoc](https://typedoc.org/)