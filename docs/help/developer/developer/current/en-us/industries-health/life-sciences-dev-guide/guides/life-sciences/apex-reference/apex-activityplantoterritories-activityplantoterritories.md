---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: aae491e21d4718b450a51af7258e1df3bd23d09e67af56101fd53ae98abb5ba4
title: ActivityPlanToTerritories(activityPlanId, territoryIds)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/apex-reference/apex-activityplantoterritories-activityplantoterritories.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-activityplantoterritories-activityplantoterritories.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d69a4840484d872f4601ccaf2762dd0c1bf4cf8d9aeb0b25700cf6f298590fce
products:
  - Life Sciences
---

# `ActivityPlanToTerritories(activityPlanId, territoryIds)`

Creates an instance of the ActivityPlanToTerritories class to pair a source activity plan with territory IDs.

## API Version

65.0

## Requires Chatter

No

## Signature

`public ActivityPlanToTerritories(String activityPlanId, List<String> territoryIds)`


## Parameters

- _activityPlanId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    ID of the source activity plan to associate with the specified territories.

- _territoryIds_

  - : Type: [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm)\<[String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)>

    IDs of the territories to assign to the cloned activity plan.

## Return Value

Type: `ActivityPlanToTerritories`

- **[ActivityPlanToTerritories Properties](https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/apex-input-activity-plan-to-territories.md)**


    Properties for pairing a source activity plan ID with territory IDs for assignment.
