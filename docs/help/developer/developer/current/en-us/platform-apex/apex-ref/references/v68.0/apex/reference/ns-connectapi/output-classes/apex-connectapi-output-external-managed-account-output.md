---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ad75212823ef6e7509bf1c035c26ed0e32b394a69838f53700c82a6b4ec9690
title: ConnectApi.ExternalManagedAccountOutput
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-apex/apex-ref/references/v68.0/apex/reference/ns-connectapi/output-classes/apex-connectapi-output-external-managed-account-output.md
canonical_url: https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-external-managed-account-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 70531d9befd54e1565bd18a92f97dc6f1cf0b992f2931a265b8f4f97c3792122
products:
  - Salesforce Platform
---

# ConnectApi.ExternalManagedAccountOutput

Externally managed account.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`accountId`|String|ID of the account managed by another account.|49.0|
|`accountName`|String|Name of the external managed account record.|53.0|
|`address`|[`ConnectApi.​ExternalManagedAccount​AddressOutput`](https://developer.salesforce.com/docs/platform/apex-ref/references/apex-ref/apex-connectapi-output-external-managed-account-address-output.md)|Default shipping address of the external managed account.|53.0|
|`externalManaged​AccountId`|String|ID of the external managed account record.|49.0|
|`isMyAccount`|Boolean|Specifies whether the account is the context user’s account (`true`) or not (`false`).|53.0|

**See Also**  


-   [ConnectApi.ExternalManagedAccountCollectionOutput](https://developer.salesforce.com/docs/platform/apex-ref/ns-connectapi/output-classes/apex-connectapi-output-external-managed-account-collection-output.md)

