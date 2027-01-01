---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: af823ac70fda5b178ce7a9eded185f3caef266714fafd42c295f309021dc7e39
title: View Metrics and Linked Collection Plans on Account Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/collections_view_summary_on_account_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.collections_view_summary_on_account_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 965e36dab68abf288560a7fc72c43562ff466b6f57647d394af90dfc94f1fe03
description: As collections specialists, you can quickly identify high-priority collection accounts and strategically plan collection activities by reviewing key metrics on the account record pages. These metrics include the total initial due amount, the current total due, the total payments received, and the average days past due. You can also view all collection plans associated with the account on the account record details page.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# View Metrics and Linked Collection Plans on Account Pages

As collections specialists, you can quickly identify high-priority collection accounts and strategically plan collection activities by reviewing key metrics on the account record pages. These metrics include the total initial due amount, the current total due, the total payments received, and the average days past due. You can also view all collection plans associated with the account on the account record details page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <a href="https://help.salesforce.com/s/articleView?id=ind.collections_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products, editions, and permissions for Collections. Then learn how your product handles permissions and how to assign them.">View product and edition availability.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d7766e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d7766e66 ">To access Collections console app, and view the object record details page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d7766e66 ">Collections and Recovery Specialist</td>

          </tr>
        </tbody>
      </table>

Make sure that your org admin has [set up the required prerequisites](https://help.salesforce.com/s/articleView?id=ind.collections_setup_insights_account_page.htm&language=en_US) so that you can view the Collections metrics and linked collection plans on account record pages.

1. From the App Launcher, find and select **Collections**.
2. To view the key Collections metrics and all the collection plans linked to an account, go to Accounts, and open an account record details page.
    
    View key Collections metrics, such as total initial and current due amounts, payments received, and average days past due. However, the aggregate function doesn't support multicurrency conversions. The total values are calculated by using only the numerical values, and are displayed in your org’s default currency.