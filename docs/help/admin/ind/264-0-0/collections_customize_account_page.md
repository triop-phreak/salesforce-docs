---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 577203101e74614b7656184f3b6f8478de4e5abbdddc1f6ba8ec6311a0d3e048
title: Customize Lightning Pages to View Collections Summary and Linked Collection Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_customize_account_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_customize_account_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fa95e45cbd52259ddd2aa57f47b35246396d1481dc6d0d49784425c321a319d1
description: To show the key collections metrics, such as average days past due, total initial due amount, total current due amount, and total payments received of all the collection plans linked to an account, add the ShowCollectionsSummaryForAccount Flexcard to an account record page. To view all the collection plans linked to an account, add the Dynamic Related List–Single component to an account record page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Customize Lightning Pages to View Collections Summary and Linked Collection Plans

To show the key collections metrics, such as average days past due, total initial due amount, total current due amount, and total payments received of all the collection plans linked to an account, add the ShowCollectionsSummaryForAccount Flexcard to an account record page. To view all the collection plans linked to an account, add the Dynamic Related List–Single component to an account record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d13190e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13190e68 ">To add the ShowCollectionsSummaryForAccount Flexcard, and the Dynamic Related Lists
              component to Lightning pages in the Lightning app Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d13190e68 ">
              <p>Collections and Recovery Admin permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application
                permission</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Collections**.
2. Click **Accounts**, and open an account record details page.
3. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-collections-264-0-0-production-enus/c873fa26-14f1-4013-9662-5777288f330f/collections/images/collections_setup_icon.png), and then select **Edit Page**.
4. Drag the Flexcard component from the Components panel to the Lightning page canvas location where you want to position the component on the record page.
5. In the Properties pane, select the Flexcard that you have cloned and customized from the prebuilt Flexcard, ShowCollectionsSummaryForAccount.
6. Drag the Dynamic Related List–Single component from the Components panel to the Lightning page canvas location where you want to position the component on the record page.
7. In the Dynamic Related List–Single properties pane, enter these details.
    1. For related list, search and select **Collection Plans**
    2. Enter a label for the related list.
    3. For related list, search and select **Type**.
    4. Specify the number of records to show in the list.
    5. Specify the fields to show.
    6. Specify the sort field and sort order.
8. Save the changes and activate the page.