---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d907996d85c48cc1cdba098d4064db77820053f307523966fb4cda726ec72ed7
title: Organization Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/classes/apex-connectapi-organization-static-methods.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-organization-static-methods.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 87f11139f4309350e2e7ec19881ab08ac59df68acf64f5ae164fa7128fd3f18b
products:
  - Salesforce Platform
---

# Organization Class

Access information about an org.

## Namespace

[ConnectApi](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-classes-connect-api.md)

## Organization Methods

These methods are for `Organization`. All methods are static.

-   **[getSettings()](#getsettings)**  


    Get information about the context user and the org, including which features are enabled.


### `getSettings()`

Get information about the context user and the org, including which features are enabled.

#### API Version

28.0

#### Requires Chatter

No

#### Signature

`public static ConnectApi.OrganizationSettings getSettings()`



#### Return Value

Type: [`ConnectApi.OrganizationSettings`](https://developer.salesforce.com/docs/platform/apex-ref/references/output-classes/apex-connectapi-output-organization.md)

