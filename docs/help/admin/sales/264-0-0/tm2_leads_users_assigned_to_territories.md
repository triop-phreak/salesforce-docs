---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6fd4c25dd82b53537d69a757e66487b66736bda93cdc3b149e60e58f0d7c1330
title: Show Your Reps Other Users Assigned to Their Leads’ Territories
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/tm2_leads_users_assigned_to_territories.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.tm2_leads_users_assigned_to_territories.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9cae267c53eb658b613d05702970eaf4ac8203b3247bf83a5122ae73ec55e35b
description: Increase the chances of your sales reps engaging prospects when they work with teammates on leads. Set up leads so that ones assigned to territories through Sales Territories show any teammates also assigned to those territories.
products:
  - Sales Cloud
release: "264"
---
# Show Your Reps Other Users Assigned to Their Leads’ Territories

Increase the chances of your sales reps engaging prospects when they work with teammates on leads. Set up leads so that ones assigned to territories through Sales Territories show any teammates also assigned to those territories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic for some features and Lightning Experience for all features</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Performance</strong> and <strong>Developer</strong> Editions and in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Sales</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d46078e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d46078e72 ">To create territories:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d46078e72 ">
              <p>View Setup and Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Territories</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the object manager settings for leads, open page layouts.
2. Add the related list **Users in Assigned Territories** to the page layout.
    
    ![Related list that shows other users assigned to the lead's territory](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/sales_territories/tm2_users_assigned_to_lead_territories_layouts.png)
3. Save your changes.
    
    Users assigned to the same territory as the lead appear directly on the lead record.
    
    ![Users assigned to the same territory as the lead](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/sales_territories/tm2_users_assigned_to_lead_territories_results.png)