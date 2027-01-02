---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 258b65d6d40e48e01478dd18bbf9ea2cdda67819f78aa043aacadd092ddcc39e
title: ConnectApi.EditClaimFinclReserveLimitInputRepresentation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-fsc-ins/insurance-developer-guide/guides/insurance/insurance-claim/apex-reference/ns-connectapi/input-classes/apex-connectapi-input-edit-claim-fincl-reserve-limit.md
canonical_url: https://developer.salesforce.com/docs/industries/insurance-developer-guide/guide/apex-connectapi-input-edit-claim-fincl-reserve-limit.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 046ba735f339117fd25efc87341812a4c9351179593533689522f47496099657
products:
  - Insurance
---

# ConnectApi.EditClaimFinclReserveLimitInputRepresentation

Input representation for updating a setup-time claim financial reserve limit.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`changeDescription`|String|Reason for editing the claim financial reserve limit. The description is saved in the claim financial reserve limit change log record created for the version.|Optional|68.0|
|`effectiveEndDate`|String|Date on which the reserve limit expires. The date must be in ISO 8601 `yyyy-MM-dd` format. You can't change this date after the reserve limit record has consumption details.|Optional|68.0|
|`effectiveStartDate`|String|Date on which the reserve limit becomes effective. The date must be in ISO 8601 `yyyy-MM-dd` format. You can't change this date after the reserve limit record has consumption details.|Optional|68.0|
|`enforcementMode`|String|Specifies the action to take when the reserve limit is exceeded. Valid values are `Warning` and `Block`.|Optional|68.0|
|`isActive`|Boolean|Indicates whether the claim reserve limit is active (`true`) or not (`false`). You cannot deactivate a reserve limit with existing consumption.|Optional|68.0|
|`name`|String|Name of the claim financial reserve limit record.|Optional|68.0|
|`reserveAmount`|Double|Reserve limit amount. The amount can't be less than the amount already consumed.|Optional|68.0|

