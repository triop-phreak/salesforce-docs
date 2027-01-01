---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ec3a8de8944970447432f6e2e4170066a8fb74cfb9988a413d09405567dbe25
title: Turn On Global Promotions Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/global_promotions_management_setup_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_setup_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3acbba4fa9ba7ce4e707077d1efff1bb2bcd62c9c0b90be0c68b49ae07a573bd
description: Turn on the setting in your org to enable the capabilities of Global Promotions Management. You can also turn on personalized values for Buy X and Spend X promotion rules.
products:
  - Marketing
release: "264"
---
# Turn On Global Promotions Management

Turn on the setting in your org to enable the capabilities of Global Promotions Management. You can also turn on personalized values for Buy X and Spend X promotion rules.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions with Real-Time Offer Management</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d12726e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12726e67 ">To enable Global Promotions Management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12726e67 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d12726e67 ">To turn on personalized values for promotion rules:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d12726e67 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

After you turn on Global Promotions Management, the Promotions and Offers Console app is added to the org.

Marketing managers can use the Promotion Console tab to create promotions. On the Promotion Console tab, marketing managers can:

- Create promotions
- View the company’s promotions calendar
- Manage their promotion reward catalog
- Track promotion performance

Marketing managers can use the Offer Console tab to create offers. On the Offer Console tab, marketing managers can:

- Create Offer
- Manage Approvals
- Manage Content Assets

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_warning.png)

Warning After you turn on Global Promotion Management, you can’t turn it off. Work with business executives in your organization and marketing managers to decide if your company wants to use the capabilities of Global Promotions Management to run promotions.

From the same settings page, you can also turn on personalized values for promotion rules. This preference lets marketing managers use a personalized purchase target, such as a customer's Easy, Moderate, or Hard Target, instead of a fixed value, when they configure Buy X and Spend X promotion rules. This preference requires Data Cloud and Personalization, in addition to Global Promotions Management.

Here’s what changes in your org after you turn on personalized values for promotion rules.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-real_time_offer_management-264-0-0-production-enus/3de1e6f1-c2af-42fc-92e6-b7ccb393f1a5/images/icon_important.png)

Important Turning on this preference doesn't automatically populate customers' target values. After you create a promotion in Global Promotions Management templates, you must manually enter the customer's target value on the Promotion Party Usage record to use a personalized target for each customer. Promotion rules that use a Personalized Value, don't qualify a customer's cart until that customer's target value is entered.

1. From Setup, in the Quick Find box, enter Global Promotions Management Settings, and then select **Global Promotions Management Settings**.
2. Turn on Global Promotions Management.
3. Click **OK**.
4. To use personalized purchase targets in Buy X and Spend X promotion templates, also turn on **Personalized Promotions Rule Configuration**.

See [Global Promotions Management Availability with Other Salesforce Products](https://help.salesforce.com/s/articleView?id=mktg.global_promotions_management_learn_availability_with_other_products.htm&language=en_US).