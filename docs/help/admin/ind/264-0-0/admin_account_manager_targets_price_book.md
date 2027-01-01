---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dec54a032ae1398296af11cd80ca67fda97b9c2e51e48ff5020fd060185369f1
title: Specify the Default Price Book for Account Manager Targets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_account_manager_targets_price_book.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_account_manager_targets_price_book.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 253b57f3306b577022bf1ddf1bbd4fa235d5a60b8afe21e8886c859ae066b804
description: Specify the default price book for the account manager targets that are distributed by product. The selected price book is populated by default in all the target distributions when account managers distribute a target by product. By selecting a default price book, account managers don’t need to manually select a price book for each target distribution. Account managers can replace the default price book with another one in a target distribution.
products:
  - Manufacturing
release: "264"
---
# Specify the Default Price Book for Account Manager Targets

Specify the default price book for the account manager targets that are distributed by product. The selected price book is populated by default in all the target distributions when account managers distribute a target by product. By selecting a default price book, account managers don’t need to manually select a price book for each target distribution. Account managers can replace the default price book with another one in a target distribution.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103904e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103904e66 ">To select the default price book for account manager targets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103904e66 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Account Manager Targets in the Quick Find box, and then select **Account Manager Targets**.
2. In the Price Book section, search for and select a price book.
    
    ![Select pricebook for products](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/mfg_amt_price_book.png)

#### See Also

- [Distribute Account Manager Targets](https://help.salesforce.com/s/articleView?id=ind.user_account_manager_targets_distribute.htm&release=264.0.0&type=5 "You can distribute target assignments by accounts and products. You can also distribute an overall target by time period, or a target assignment for a product or an account by time period.")