---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ba7950cd9c0e4f151c7a92b983111e3d60ac38e0027c2f489362407f78537dc
title: Customize Lightning Pages to View Collection Plans and Related Records in a Hierarchical View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_customize_page_hierarchical_view.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_customize_page_hierarchical_view.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02460c160bb22814ba15761700b9d8138b531c696c14b3b44e8f44989150b61f
description: To enable collections specialists to view collection plans and their related records, add the Hierarchical View component to the financial account record page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Customize Lightning Pages to View Collection Plans and Related Records in a Hierarchical View

To enable collections specialists to view collection plans and their related records, add the Hierarchical View component to the financial account record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12091e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12091e68 ">To customize a Lightning record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12091e68 ">
              <p>Collections and Recovery Admin permission set</p>
              <p>AND</p>
              <p>Modify All Data
                permission</p>
              <p>AND</p>
              <p>Customize Application permission</p>
              <p>AND</p>
              <p>OmniStudio Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">FSC Sales permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

Collections specialists can manage collection activities more efficiently by viewing related financial accounts, collection plans, and collection plan items all at once on the financial account record details page. They can view collection plans and related records up to three levels.

1. From the App Launcher, find and select **Collections**.
2. Click **Financial Accounts**, and open a financial account record page.
3. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-collections-264-0-0-production-enus/c873fa26-14f1-4013-9662-5777288f330f/collections/images/collections_setup_icon.png), and then select **Edit Page**.
4. Drag the Hierarchical View component from the Components panel to the Lightning page canvas location where you want to position the component on the record page.
5. In the Properties pane, select first-level related list and second-level related list.
    
    For example, on the financial account record page, the first-level related list is Collection Plans, and the second-level related list is Collection Plan Items. Your collections specialists can view all collection plans and collection plan items linked to a financial account on its record details page.