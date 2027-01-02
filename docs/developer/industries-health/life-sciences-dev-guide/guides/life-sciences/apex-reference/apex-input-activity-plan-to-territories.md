---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f02fee3d01b2083bc6216563e210db5f411289edea02021dea1e491a5a785f97
title: ActivityPlanToTerritories Properties
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/apex-reference/apex-input-activity-plan-to-territories.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-input-activity-plan-to-territories.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c9dc468849d3edb21372af3c9feaad51b4b108c2c970e3a98bfcf39da1edccde
products:
  - Life Sciences
---

# ActivityPlanToTerritories Properties

Properties for pairing a source activity plan ID with territory IDs for assignment.

|Property|Type|Description|Required or Optional|Available Version|
|--------|----|-----------|--------------------|-----------------|
|`activityPlanId`|[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)|ID of the source activity plan to associate with the specified territories.|Required|65.0|
|`territoryIds`|[List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)>|IDs of the territories to assign to the cloned activity plan.|Required|65.0|

