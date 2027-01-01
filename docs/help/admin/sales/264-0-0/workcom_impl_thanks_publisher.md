---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88a129873876c4157ebe62bb9e1e62bcdbc48ba2123d155129b8024fe5ab3735
title: Configure Thanks in the Chatter Publisher and Salesforce Mobile App Action Bar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/workcom_impl_thanks_publisher.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.workcom_impl_thanks_publisher.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82f9c8ce44115d85e1c5012875191888fbdcdb108c172bf3a1da1cb0a92f1096
description: You can change the position of the Thanks action in the Chatter publisher and the Salesforce mobile app action bar, or even hide Thanks for specific profiles.
products:
  - Sales Cloud
release: "264"
---
# Configure Thanks in the Chatter Publisher and Salesforce Mobile App Action Bar

You can change the position of the Thanks action in the Chatter publisher and the Salesforce mobile app action bar, or even hide Thanks for specific profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;"><strong>WDC</strong> is available for existing WDC customers in <strong>Professional Edition</strong>,
                <strong>Enterprise Edition</strong>, <strong>Performance Edition</strong>, <strong>Unlimited Edition</strong>, and
                <strong>Developer Edition</strong>.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_important.png)

Important Starting in Spring ’22, WDC isn’t available to new Salesforce customers. For existing customers, WDC features and records from Badges, Skills, and Thanks aren’t affected and will remain available in the application beyond Spring ’22. WDC Goals, Coaching, Feedback, Performance, and Rewards features won’t appear in the application anymore, and records created previously will no longer be accessible.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note On May 1, 2020, we rebranded this suite. It's now called WDC.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d56454e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d56454e86 ">To set up actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d56454e86 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To modify the Chatter publisher, actions in the publisher must be enabled.

1. From Setup, enter Chatter Settings in the Quick Find box, then select **Chatter Settings**.
2. Confirm that Enable Actions in the Publisher is selected in the Actions in the Publisher section. If it isn’t enabled, click **Edit**, select Enable Actions in the Publisher, and click **Save**.
3. From Setup, enter Publisher Layouts in the Quick Find box, then select **Publisher Layouts**.
4. Click **Edit** next to the Global Publisher Layout.
5. Drag the **Thanks** action to where you want it to appear in the Chatter publisher or the Salesforce mobile app action bar.
6. Click **Save**.

You can hide Thanks for specific users by changing profile visibility settings.

#### See Also

- [Thanks and Skills Features](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_motivate_intro.htm&release=264.0.0&type=5 "Set up Thanks and Skills features by configuring thanks in the Chatter publisher and assigning a publisher layout to profiles.")
- [Assign Publisher Layout to Profiles](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_assign_layouts_to_profiles.htm&release=264.0.0&type=5 "Assign the publisher layout with Thanks to user profiles. People with these profiles can thank their coworkers directly from the publisher.")