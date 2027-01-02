---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 395f5fe2362b7762cf37cbb00d8836ccfed743036b08cf80a4891c0c6ce66e89
title: Case Participant Info Wrapper
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/fsc-dev-guide/guides/fsc-api/requests/connect-requests-case-participant-info-wrappe.md
canonical_url: https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-case-participant-info-wrappe.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: f5d3c09275144759875fa547df6dd7510061acd54228a256538c3ce10f720b23
products:
  - Financial Services
---

# Case Participant Info Wrapper

Input representation of a case participant associated with the complaint.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalInfo`|Map\<String, [Generic Object Wrapper](https://developer.salesforce.com/docs/industries/fsc-dev-guide/guide/connect-requests-generic-object-wrappe.md)>|Additional information about the case participant.|Optional|58.0|
|`authorizationProof`|String|Proof of authorization for the case participant. Possible values are:<ul><li>`Email Consent`</li><li>`Verbal Consent`</li><li>`Power of Attorney`</li><li>`Joint Ownership`</li></ul>|Required when the complainant is a customer representative, otherwise optional|58.0|
|`participantId`|String|Case participant’s account ID.|Required|58.0|
|`preferredCallTimeFrom`|String|Preferred time window to call the case participant.|Optional|58.0|
|`preferredCallTimeTo`|String|Preferred time window to call the case participant.|Optional|58.0|
|`preferredCommunicationMode`|String|Preferred mode of communication by the case participant to get updates related to the complaint.|Optional|58.0|
|`role`|String|Role of the case participant. Possible values are:<ul><li>`Complainant`</li><li>`Complainant Representative`</li></ul>|Optional|58.0|
|`status`|String|Status of the case related to the participant. Possible values are:<ul><li>`Active`</li><li>`In Review`</li><li>`Pending`</li><li>`Submitted`</li></ul>|Optional|58.0|

