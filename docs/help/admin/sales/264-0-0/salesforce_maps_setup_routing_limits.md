---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c4c5cf2539667a74f7792570e00d3eaae6946d8c15aec0290fe666342b87a81
title: Salesforce Maps Routing Limits and Considerations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/salesforce_maps_setup_routing_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.salesforce_maps_setup_routing_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bece3836f5a5dd65c4fb7982b02f698d162921d3a8f14daa0dd573b6216cc80d
description: Keep these routing limits and considerations in mind when you build and optimize routes. Routes approaching these limits can take up to 2 minutes to optimize.
products:
  - Sales Cloud
  - Salesforce Maps
release: "264"
---
# Salesforce Maps Routing Limits and Considerations

Keep these routing limits and considerations in mind when you build and optimize routes. Routes approaching these limits can take up to 2 minutes to optimize.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong> and <strong>Salesforce Classic</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- Maximum 150 waypoints with traffic (includes start and end).
- Maximum 120 waypoints for time-based routes.
- Maximum 120 events per day when using the Schedule feature.
- In Pedestrian mode, the distance between consecutive waypoints can't exceed 3.1 miles (5 km).
- Proximity circles measure straight-line distance, not driving distance. Use routing for actual drive time and mileage.
- The routing role hierarchy setting supports role hierarchies with 400 or fewer levels.