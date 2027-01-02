---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 442750690989e222841c1e7d36f9743c4463db0673c9c73a35c6d0e94467a5e3
title: Tax Filing Participant
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/responses/connect-responses-tax-filing-participant.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/connect-responses-tax-filing-participant.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 227abda76979c460443795ce57a4a8600a9949fa2efebe67af3460344bd75825
products:
  - Public Sector
---

# Tax Filing Participant

A participant in a tax filing (primary, spouse, or dependent).

|Property Name|Type|Description|Filter Group and Version|Available Version|
|-------------|----|-----------|------------------------|-----------------|
|`dependentType`|String|Type of dependent (Qualifying_Child, Qualifying_Relative, Other).|Big, 68.0|68.0|
|`firstName`|String|First name.|Big, 68.0|68.0|
|`id`|String|Stable unique record identifier (DMO record id).|Big, 68.0|68.0|
|`identificationNumber`|String|Masked TIN/SSN.|Big, 68.0|68.0|
|`identificationType`|String|Identification type (for example, SSN, EIN).|Big, 68.0|68.0|
|`isDependent`|Boolean|Whether the participant is claimed as a dependent.|Big, 68.0|68.0|
|`lastName`|String|Last name.|Big, 68.0|68.0|
|`relationship`|String|Relationship to primary filer (Primary, Spouse, Daughter, Son, etc.).|Big, 68.0|68.0|

