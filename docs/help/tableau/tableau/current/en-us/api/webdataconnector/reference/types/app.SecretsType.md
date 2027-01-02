---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 3606087ce369911f45f4d2763c7e5d458b921e90e8429a7879715c7371cd33cb
title: SecretsType | @tableau/taco-toolkit - v2.1.0
collection: tableau
version: current
locale: en-us
portal_url: https://docs.salesforce.com/tableau/current/en-us/api/webdataconnector/reference/types/app.SecretsType.md
canonical_url: https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/app.SecretsType.html
source_site: help.tableau.com
content_type: documentation
content_hash: 10e6f3732258d31b0fe89f1c020215b6fe3859aa1bd28c7c1fb1346c31668a98
description: Documentation for @tableau/taco-toolkit
---
- [@tableau/taco-toolkit](https://help.tableau.com/current/api/webdataconnector/en-us/reference/index.html)
- [app](https://help.tableau.com/current/api/webdataconnector/en-us/reference/modules/app.html)
- [SecretsType](https://help.tableau.com/current/api/webdataconnector/en-us/reference/types/app.SecretsType.html)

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