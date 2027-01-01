---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2223bbca9fecdaae838c5f4665df30cf3994d16f5cb00e7c2e60d582d3960fc
title: Explore the Actionable Relationship Center on Vehicle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_arc_vehicle_user.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_arc_vehicle_user.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d4d99643485af8811f4f78aa2e15485cd1d2f4d39041ccd95d774c9ad5adc09
description: Explore relationships on an Actionable Relationship Center (ARC) relationship graph to get a single, unified view of records associated with a vehicle.
products:
  - Automotive
release: "264"
---
# Explore the Actionable Relationship Center on Vehicle

Explore relationships on an Actionable Relationship Center (ARC) relationship graph to get a single, unified view of records associated with a vehicle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51308e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51308e63 ">To use Actionable Relationship Center graphs:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51308e63 ">Automotive Foundation User permission set.</td>

          </tr>
        </tbody>
      </table>

Make sure your admin has added the ARC Relationship Graph component to the Vehicle page layout that’s assigned to you.

1. Open a Vehicle record.
2. Click the ARC graph tab.
3. View the following information:
    - Root record name: Name of the vehicle.
    - Child record name: Name of the related record such as the asset name, account name, or product name.
    - Node actions: Actions such as Edit, Clone, or Delete. This depends on how your admin has configured the graph.
    - Node information: Information such as asset status, model name, or make name. This depends on how your admin has configured the graph.
    - Number of child records: Number of records for a related object.
4. To show record details, click a record name on a node.
5. If there are more than five child records, click **Show More** to see more records.
    
    When Show Child Records is enabled, child records show in the same node as the parent node.

![ARC relationship graph on Vehicle.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_vehicle_arc.png)

#### See Also

- [_Salesforce Help_: Configure Actionable Relationship Center Graphs for Accounts and Vehicles](https://help.salesforce.com/s/articleView?id=ind.auto_configure_arc.htm&release=264.0.0&type=5 "Help users understand the relationship between people and vehicles with Actionable Relationship Center (ARC) graphs. Build custom ARC graphs to connect objects that show related information such as households, visits and vehicles associated to an account. Add the ARC Relationship Graph component to Vehicle or Account pages to let your users engage with the records. Customize card names, display fields, and object and record actions so your users can easily navigate and interact with records during customer engagements.")
- [_Salesforce Help_: Configure Actionable Relationship Center Graphs](https://help.salesforce.com/s/articleView?id=ind.auto_configure_arc.htm&release=264.0.0&type=5 "Help users understand the relationship between people and vehicles with Actionable Relationship Center (ARC) graphs. Build custom ARC graphs to connect objects that show related information such as households, visits and vehicles associated to an account. Add the ARC Relationship Graph component to Vehicle or Account pages to let your users engage with the records. Customize card names, display fields, and object and record actions so your users can easily navigate and interact with records during customer engagements.")