---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1df3e8f672e642a684834a27e767882c0466e627e5b1d4f25e46d2e9c0c5b278
title: Activate the Promise-to-Pay Hold Flow for Repossession Items
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_activate_ptp_hold_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_activate_ptp_hold_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f88593fcee6c4b799c0a741351b714900bc58e84723dd882be8e3afaf4ffd3a
description: Clone and activate the reference flow that automatically places a repossession item on hold when a promise to pay is created against its collection plan.
products:
  - Automotive
release: "264"
---
# Activate the Promise-to-Pay Hold Flow for Repossession Items

Clone and activate the reference flow that automatically places a repossession item on hold when a promise to pay is created against its collection plan.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25183e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d25183e63 ">To clone and activate the flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25183e63 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Salesforce ships **Create Repo Hold on PTP** as an inactive reference flow. When a Payment Schedule's type is updated to Promise to Pay, the flow finds the associated Repossessions and Repossession Items through the referenced Collection Plan or Financial Account. It then creates a Repossession Item Processing Hold for each item that isn't already on hold.

1. From **Setup**, in the Quick Find box, enter **Flows**, and then select **Flows**.
2. Open **Create Repo Hold on PTP**.
3. Clone the flow.
    
    Salesforce ships it as an inactive reference flow, so you activate your own copy rather than the shipped version.
4. Save and activate your cloned flow.

Creating a promise to pay against a collection plan automatically creates a Repossession Item Processing Hold on each repossession item that isn't already on hold.

See also: [Collections Overview on the Repossession Record](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_collections_overview.htm&type=5&language=en_US).