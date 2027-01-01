---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7d91f034a6b63229fc27858801d4f3cd49a9079072d506dba4b024e93ea5d41
title: Sync Your Local Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_analytics_predicted_air_travel_carbon_emissions_sync_local_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_predicted_air_travel_carbon_emissions_sync_local_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a9595b8a71e65c218c960794c5b1b352227defa97c53c12fdffd981328ead1a
description: Use Air Travel Energy Use object fields to predict carbon emissions from air travel.
products:
  - Net Zero
release: "264"
---
# Sync Your Local Data

Use Air Travel Energy Use object fields to predict carbon emissions from air travel.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Add these Air Travel Energy Use object fields to the data sync:

 
| Air Travel Energy Use Field | Description |
| --- | --- |
| Cost Center | The cost center of the employee who's traveling by air. |
| Segment Distance (Miles) | The total segment distance the employee traveled categorized by country and cost center. |
| Carbon Footprint Report Date | The date from when the existing data is valid. |
| Haul Length | The haul length of the flight that the employee travels by. |
| Scope 3 Emissions (tCO2e) | The scope 3 emissions from the flight that the employee travels by, in metric tonnes of carbon dioxide equivalent. |
| Destination City | The destination city of the flight that the employee travels by. |
| Source City | The source city of the flight that the employee travels by. |
| Traveler Base Country | The base country of the employee who’s traveling by air. |
| Air Travel Energy Use ID | The ID of the air travel energy use record associated with the employee who’s traveling by air. |

#### See Also

- [Add and Remove Local Salesforce Objects and Fields from Data Sync](https://help.salesforce.com/articleView?id=analytics.bi_integrate_connectors_salesforce_local_add_remove_objects.htm&type=5&language=en_US)