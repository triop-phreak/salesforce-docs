---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c344c39081ba4ac15be9faf5d6082aac3496376c90fa6fa57706e031b116d48
title: Create a Customer Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_task_admin_create_customer_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_task_admin_create_customer_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6f1771617163e96b159ff73f8288cc64803ef59c4d7ff9f6f3bb8e3af342becc
description: Make administration easy by grouping customers into customer sets. For example, to associate a promotion with a large number of customers, create a customer set, and then assign the promotion to the set.
products:
  - Consumer Goods
release: "264"
---
# Create a Customer Set

Make administration easy by grouping customers into customer sets. For example, to associate a promotion with a large number of customers, create a customer set, and then assign the promotion to the set.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17046e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17046e67 ">To create a customer set:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17046e67 ">CGCloud Business Admin</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-consumer_goods_trade_promo-264-0-0-production-enus/cdc00c39-52d2-421d-af45-0cced1b31e2d/images/icon_tip.png)

Tip You’ve limited TPM capabilities when you use customer sets. So, we recommend that you use the customer hierarchy instead.

1. From the App Launcher, find and select **Customer Sets**.
2. Click **New**.
3. Enter the description for the customer set.
4. Select a sales organization.
5. Save your changes.
6. Add customers to the customer set.
    1. From the Customer Set Customers related list, click **New**.
    2. Select a customer, and then save your changes.
    3. To add more customers, repeat these steps.
7. Add a manager to the customer set.
    1. From the Customer Set Managers related list, click **New**.
    2. Select a user.
    3. Enter the valid from and the valid through dates.
    4. Select **Activate**.
    5. Save your changes.