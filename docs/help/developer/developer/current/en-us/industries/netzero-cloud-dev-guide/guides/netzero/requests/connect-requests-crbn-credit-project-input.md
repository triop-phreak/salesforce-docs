---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b3796a681b99bf0bdae0af32fd11e11afce5bdc8b71e8d1cddc494ff3f40c490
title: Carbon Credit Project Input
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/netzero-cloud-dev-guide/guides/netzero/requests/connect-requests-crbn-credit-project-input.md
canonical_url: https://developer.salesforce.com/docs/industries/netzero-cloud-dev-guide/guide/connect-requests-crbn-credit-project-input.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e3dba2e58473ec6e5dc9bd11a6e172a9235ed11329fec35ff1d4b63a82d97f78
products:
  - Net Zero
---

# Carbon Credit Project Input

Input representation of the carbon credit project.

## Properties

|Name|Type|Description|Required or Optional|Available Version|
|----|----|-----------|--------------------|-----------------|
|`additionalBenefits`|String|Specifies the additional benefits related to the carbon credit project.<br/>Possible values are:<br/><ul><li>`Access`</li><li>`Biodiversity`</li><li>`Education`</li><li>`Energy`</li><li>`Health`</li></ul>|Optional|57.0|
|`country`|String|The country in which the carbon credit project is implemented.|Optional|57.0|
|`crbnCrMethodology`|String|The method that is used to adjust the carbon credits during the lifecycle of the project.|Optional|57.0|
|`description`|String|The description of the carbon credit project.|Optional|57.0|
|`externalIdentifier`|String|The external identifier of the data that is imported for the carbon credit project.|Required|57.0|
|`fundedBy`|String|The name of the organization that's funding the carbon credit project.|Optional|57.0|
|`mitigationType`|String|Specifies the mitigation strategy associated with this carbon credit project.<br/>Possible values are:<br/><ul><li>`Prevention`</li><li>`Reduction`</li><li>`Removal`</li><li>`Sequestration`</li></ul>|Optional|57.0|
|`name`|String|The name of the environmental project that generates carbon credits by removing greenhouse gases or preventing a certain quantity of greenhouse gases from being released.|Required|57.0|
|`projRegistryIdentifier`|String|The unique identifier that's assigned by the registry to the carbon credit project.|Optional|57.0|
|`projectType`|String|Specifies the type of the carbon credit project.<br/>Possible values are:<br/><ul><li>`Agriculture`</li><li>`ForestryandLandUse`</li><li>`FuelSwitching`</li><li>`HouseholdDevices`</li><li>`IndustrialManufacturing`</li><li>`RenewableEnergy`</li><li>`TransportationWasteDisposal`</li></ul>|Optional|57.0|
|`projectUrl`|String|The URL that contains the carbon credit project details.|Optional|57.0|
|`region`|String|The region within the country where the carbon credit project is implemented.|Required|57.0|
|`standardAgencyName`|String|Name of the agency associated with the carbon credit project.<br/>Possible values are:<br/><ul><li>`Climate, CommunityandBiodiversityStandards`</li><li>`GoldStandard`</li><li>`VerifiedCarbonStandard`</li><li>`VoluntaryOffsetStandard`</li></ul>|Optional|57.0|
|`verifiedBy`|String|The name of the organization that verified the carbon credit project.|Optional|57.0|
|`voluntaryRegistryName`|String|The name of the registry that lists the carbon credit projects.|Optional|57.0|

