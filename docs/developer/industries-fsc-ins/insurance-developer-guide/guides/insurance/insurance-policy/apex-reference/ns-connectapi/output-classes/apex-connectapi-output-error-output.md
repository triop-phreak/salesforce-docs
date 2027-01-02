---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 06455f1f6ec4992bc5ebb6a21bc38e5039c390c9365d27612317e4029281b3fb
title: ConnectApi.ErrorOutputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-policy/apex-reference/ns-connectapi/output-classes/apex-connectapi-output-error-output.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-output.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 9d98debecc387a435852dcf0b75610f655f1fa8171edb2e82a4517040acd44b0
products:
  - Insurance
---

# ConnectApi.ErrorOutputRepresentation

Output representation details of the error encountered while processing the request.

|Property Name|Type|Description|Available Version|
|-------------|----|-----------|-----------------|
|`detail`|String|Description of the error.|63.0|
|`errors`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[`ConnectApi.Error​DetailsOutput​Representation`](https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-output-error-details-output.md)>|Output representation of the error details.|63.0|
|`instance`|String|Instance where the error occurred.|63.0|
|`title`|String|Short label of the error type.|63.0|

