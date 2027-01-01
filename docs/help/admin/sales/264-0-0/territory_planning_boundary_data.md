---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0c3e510ba689f21fc0928cf31ba8f8b9f2593dc4b9a2b35c1a228b362b648da9
title: Boundary Data Update Cycle in Territory Planning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/territory_planning_boundary_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.territory_planning_boundary_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e6f91ca724d7f30e206cb954edb9c57f20d1a29b7d8ba62a0a4484da54fd0e8
description: Territory Planning doesn’t always reflect the latest boundary data for a specific country. The timing of when different regions process and validate updates or when you create alignments can affect the freshness of boundary data.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Boundary Data Update Cycle in Territory Planning

Territory Planning doesn’t always reflect the latest boundary data for a specific country. The timing of when different regions process and validate updates or when you create alignments can affect the freshness of boundary data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an additional cost in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Planning in English only, and only if you have Web Services API enabled</td></tr></tbody></table>

Boundary data in Territory Planning, such as zips codes, are sourced from third-party vendors. These vendors work with governmental and administrative sources for each country to validate the data, so it can take several months for Territory Planning to reflect any boundary changes or additions.

For some regions of the world, such as North America and Western Europe, vendors receive monthly or quarterly boundary updates from their sources. Other regions don’t have a regular cadence and updates vary from country to country. After updated boundary data is validated, Salesforce receives the updated data, performs additional testing and validation, and finally releases the updated boundaries during the next major release.

To limit disruptions, existing alignments don’t inherit updated boundary data. For copied data alignments, use the Refresh Data Sources option on the source dataset. For live data alignments, remove the boundary dataset in an alignment and then re-add it. For information about when to expect updated boundary data, check out the Salesforce Release Notes.

#### See Also

- [Create a Data Set in Salesforce Maps Territory Planning](https://help.salesforce.com/s/articleView?id=000389060&language=en_US)
- [United States Postal Codes and Territory Planning](https://help.salesforce.com/s/articleView?id=000388999&language=en_US)
- [Data Coverage for Salesforce Maps and Sales Performance Management](https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_reference_data_coverage.htm&language=en_US)