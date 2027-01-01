---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4debaab769c9b8ae4c3d3fdbe85972272c6806787b53a9f7c01d40582a1055ce
title: Considerations for Fleet Management in Automotive Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_fleet_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_fleet_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 308655c409bd78fbdddbb7b66e2adb3f41189238b277735dde6d3e21a955e0a0
description: Review the considerations for managing fleets in Automotive Cloud.
products:
  - Automotive
release: "264"
---
# Considerations for Fleet Management in Automotive Cloud

Review the considerations for managing fleets in Automotive Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

- If you want to capture fleet information for assets that are not vehicles, such as shipping containers, you can only select the Asset field when you create a Fleet Asset record and leave the Vehicle field blank. You can also specify the Asset Usage value for each fleet asset.
- When an Asset record isn’t related to a Vehicle record yet and you create a Fleet Asset record, the fields related to a vehicle don’t get populated. When you relate the asset to a vehicle later, you must edit the Fleet Asset record and select the Vehicle record so that the Vehicle Distance Covered and Residual fields get populated.
- Fleet, Fleet Asset, and Fleet Participant are available for Experience Cloud users.