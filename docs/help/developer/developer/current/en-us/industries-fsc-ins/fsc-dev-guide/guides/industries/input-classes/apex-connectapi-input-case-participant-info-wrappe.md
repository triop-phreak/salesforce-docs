---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 67cff53b1e63e1f2ecee96e43c98b98f79e83e9511980042a2d614b2bee76f19
title: ConnectApi.CaseParticipantInfoWrapper
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/industries/input-classes/apex-connectapi-input-case-participant-info-wrappe.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-case-participant-info-wrappe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: b11196122c4f72a1b59dd21e328882882ac6273eb52b9b8ea8e4f8a5474dc2d2
products:
  - Financial Services
---

# ConnectApi.CaseParticipantInfoWrapper

Input representation of a case participant associated with the complaint.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`additionalInfo`|[Map](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_map.htm#apex_methods_system_map)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string), [`ConnectApi.GenericObjectWrapper`](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/apex-connectapi-input-generic-object-wrappe.md)>|Additional information about the case participant.|Optional|58.0|
|`authorizationProof`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Proof of authorization for the case participant. Possible values are:<ul><li>`Email Consent`</li><li>`Verbal Consent`</li><li>`Power of Attorney`</li><li>`Joint Ownership`</li></ul>|Required when the complainant is a customer representative, otherwise optional|58.0|
|`participantId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Case participant’s account ID.|Required|58.0|
|`preferredCallTimeFrom`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Preferred time window to call the case participant.|Optional|58.0|
|`preferredCallTimeTo`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Preferred time window to call the case participant.|Optional|58.0|
|`preferredCommunicationMode`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Preferred mode of communication by the case participant to get updates related to the complaint.|Optional|58.0|
|`role`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Role of the case participant. Possible values are:<ul><li>`Complainant`</li><li>`Complainant Representative`</li></ul>|Optional|58.0|
|`status`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexcode.meta/apexcode/apex_methods_system_string.htm#apex_methods_system_string)|Status of the case related to the participant. Possible values are:<ul><li>`Active`</li><li>`In Review`</li><li>`Pending`</li><li>`Submitted`</li></ul>|Optional|58.0|

