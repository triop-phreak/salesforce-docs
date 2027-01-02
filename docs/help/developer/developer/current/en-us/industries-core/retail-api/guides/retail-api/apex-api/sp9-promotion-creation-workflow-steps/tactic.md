---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8e69c716c9733a9c1ff2ba9cba9647a7fb86dd10416c3027507e30a3e6bdba61
title: Tactic
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-core/retail-api/guides/retail-api/apex-api/sp9-promotion-creation-workflow-steps/tactic.md
canonical_url: https://developer.salesforce.com/docs/industries/retail-api/guide/tactic.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7e1ec346e9606f416ff06298f65b9bf4374bfd2314a5c038441801f914d55100
products:
  - Consumer Goods
---

# Tactic

This section provides information about `tactic`.

## loadTacticDefaults2

-   Description: Loads tactic values. If the ID is provided, the record values are added. If not, it instantiates a new tactic with the`RecordType` provided by the template. If the Input Id matches and existing tactic by Id or by External Id, the tactic will be loaded. If not, a new tactic will be created.
-   Classname: Promotion2BoApiCoreWorkflowSteps
-   Method: `loadTacticDefaults`

|Property|Description|Required or Optional|
|--------|-----------|--------------------|
|`.Id`|SFDC ID or external ID for the tactic.|Optional|
|`.TacticTemplate`|Tactic template name or SFDC ID of the tactic template.|Required|

## setTacticDates2

-   Description: Sets the dates (from, through, commit, placement, order, delivery for a promotion)
-   Classname: Promotion2BoApiCoreWorkflowSteps
-   Method: `setTacticDates`

|Property|Description|Required or Optional|
|--------|-----------|--------------------|
|`.DateFrom`|Start date.|Optional|
|`.DateThru`|Dates from start to end.|Optional|
|`.InStoreDateFrom`|In store start date.|Optional|
|`.InStoreDateThru`|In store start to end date.|Optional|
|`.ShipmentDateFrom`|Shipment start date.|Optional|
|`.ShipmentDateThru`|Shipment date start to end date.|Optional|

