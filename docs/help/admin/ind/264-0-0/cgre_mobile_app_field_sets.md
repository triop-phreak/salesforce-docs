---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5083a3c228cf187c9d157afcdf800028c6d5cfcfd728b27d8cebb4a02449718
title: Configure Retail Mobility Relevant Field Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cgre_mobile_app_field_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_field_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cc08c9a160af70287f01f0064c8bc9fb27ef81cec79e813b8bbf77d4e5fd6b2d
description: Retail Mobility Field Sets control which fields sync to the Consumer Goods Cloud offline mobile app.
products:
  - Consumer Goods
release: "264"
---
# Configure Retail Mobility Relevant Field Sets

Retail Mobility Field Sets control which fields sync to the Consumer Goods Cloud offline mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Agentforce 1 Edition</strong> Editions with Consumer Goods Cloud (on-platform) enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d1145e45">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1145e45 ">To configure field sets and deployment metadata:</td>
          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1145e45 ">System Administrator</td>
        </tr>
      </tbody>
    </table>

In Sync Management, each Tracked Object references a field set, and only the fields in that referenced field set sync to the device. Sync Management doesn't require a specific field set name. The Tracked Object points to whichever field set you configure for it. An accurate field set optimizes sync-engine and device performance and ensures that devices receive exactly the fields the mobile app needs.

- **[Provision Field Sets](https://help.salesforce.com/s/articleView?id=ind.cgre_mobile_app_provision_field_sets.htm&release=264.0.0&type=5)**  
    Create and update RetailMobilityRelevant field sets for the Retail Sales Rep (Merchandiser) persona.