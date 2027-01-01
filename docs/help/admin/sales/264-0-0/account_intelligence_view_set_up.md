---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 440c79d9041aa1a2b6f9f126547c413bcef8b93eb62f6c29dfeb8a37db274c43
title: Turn On the Account Intelligence View
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/account_intelligence_view_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.account_intelligence_view_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19a4f3b38a8eca457884e320cc4a1a54f5cc66875cc08aed7b9377b85c9bc192
description: To view account activities, see vital account metrics, and access related records in one dedicated workspace, turn on the Account Intelligence view.
products:
  - Sales Cloud
release: "264"
---
# Turn On the Account Intelligence View

To view account activities, see vital account metrics, and access related records in one dedicated workspace, turn on the Account Intelligence view.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77932e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77932e72 ">To set up accounts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77932e72 ">Modify Application</td>

          </tr>
        </tbody>
      </table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_tip.png)

Tip Check out this feature in Salesforce Go! Find a guided setup experience, explore more content, discover related features, and monitor feature usage. See [Discover and Set Up Features With Salesforce Go](https://help.salesforce.com/s/articleView?id=xcloud.setup_salesforce_go.htm&type=5&language=en_US).

The Account Intelligence view is the default view for most users. To see the Account Intelligence view, click **Intelligence View** from the Account list view page. To return to the Account list view, click **List View**. If you don’t see the Account Intelligence view, your Salesforce admin can turn it on by using these steps.

1. From Setup, in the Quick Find box, enter Account Intelligence View, and then select **Account Intelligence View Setup**.
    
    ![The Setup page for the Account Intelligence view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/accounts/account_intelligence_view_setup.png)
2. Turn on Account Intelligence View.
3. Add the Intelligence View button to your Accounts List View button layout.
    1. Click **Add Button**
    2. Select **Intelligence View**
    3. Save your changes

Optionally, select the opportunity fields users can apply when customizing their Account Intelligence metrics. The default value is Amount.

To get the most out of the Account Intelligence View, turn on Einstein Activity Capture.

#### See Also

- [Set Up Einstein Activity Capture](https://help.salesforce.com/s/articleView?id=sales.aac_setup_parent.htm&type=5&language=en_US)
- [Turn On Activity Metrics](https://help.salesforce.com/s/articleView?id=sales.aac_activity_metrics_enable.htm&type=5&language=en_US)
- [Get Started With Activity 360 Reports](https://help.salesforce.com/s/articleView?id=sales.einstein_sales_activity_reporting_quick_start.htm&type=5&language=en_US)