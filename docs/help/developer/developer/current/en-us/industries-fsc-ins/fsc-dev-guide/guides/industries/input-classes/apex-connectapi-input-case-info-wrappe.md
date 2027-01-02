---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: be876494ddf9c8334624920500f4ab963439481112e4857676c98f99cabd54d0
title: ConnectApi.CaseInfoWrapper
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/industries/input-classes/apex-connectapi-input-case-info-wrappe.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-case-info-wrappe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 40a612251975d0deffacaefd50b40e46177bebc3260530b06d3b4700ef843015
products:
  - Financial Services
---

# ConnectApi.CaseInfoWrapper

Input representation of a case related to the complaint.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`accountId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|ID of the account associated with the complainant.|Optional|58.0|
|`additionalInfo`|[Map](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_map.htm#apex_methods_system_map)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string), [`ConnectApi.GenericObjectWrapper`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-generic-object-wrappe.md)>|Additional information about the case.|Optional|58.0|
|`description`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Description of the case.|Optional|58.0|
|`origin`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Origin of the case. Possible values are:<ul><li>`Email`</li><li>`Phone`</li><li>`Web`</li></ul>|Optional|58.0|
|`reason`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Reason for creating the case. Possible values are:<ul><li>`Breakdown`</li><li>`Equipment Complexity`</li><li>`Equipment Design`</li><li>`Feedback`</li><li>`Installation`</li><li>`Other`</li><li>`Performance`</li></ul>|Optional|58.0|
|`status`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Status of the case. Possible values are:<ul><li>`Escalated`</li><li>`In Progress`</li><li>`New`</li><li>`On Hold`</li><li>`Response Received`</li><li>`Submitted`</li><li>`Waiting for Customer`</li><li>`Working`</li></ul>|Optional|58.0|
|`subject`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Subject of the case.|Optional|58.0|

