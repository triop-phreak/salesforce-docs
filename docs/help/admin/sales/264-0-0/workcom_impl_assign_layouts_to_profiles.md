---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca21ecd26fc7a7b9d9e076aeaae174ae1e0e83934328eefb5158da10ff25ed15
title: Assign Publisher Layout to Profiles
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/workcom_impl_assign_layouts_to_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.workcom_impl_assign_layouts_to_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4e996d59232f02e69b51130082f6b1d39c68204fd280fa68ee1701ab3b21b704
description: Assign the publisher layout with Thanks to user profiles. People with these profiles can thank their coworkers directly from the publisher.
products:
  - Sales Cloud
release: "264"
---
# Assign Publisher Layout to Profiles

Assign the publisher layout with Thanks to user profiles. People with these profiles can thank their coworkers directly from the publisher.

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
              <p style="margin-bottom:0;"><strong>WDC</strong> is available for existing WDC customers in <strong>Professional
                  Edition</strong>, <strong>Enterprise Edition</strong>, <strong>Performance Edition</strong>, <strong>Unlimited
                  Edition</strong>, and <strong>Developer Edition</strong>.</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d18020e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d18020e86 ">To set up quick actions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d18020e86 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

If not everyone in your organization should have this feature, create another layout without Thanks and assign it to a profile. People with that profile won’t see Thanks in their publisher.

1. From Setup, enter Publisher Layouts in the Quick Find box, then select **Publisher Layouts**.
2. Click **Publisher Layout Assignment**.
3. Click **Edit Assignment**.
4. Select a user profile by clicking anywhere on its row in the table.
5. From the Publisher Layout, select the global publisher layout that you want to assign to the highlighted profile.
6. Save the layout.

#### See Also

- [Thanks and Skills Features](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_motivate_intro.htm&release=264.0.0&type=5 "Set up Thanks and Skills features by configuring thanks in the Chatter publisher and assigning a publisher layout to profiles.")
- [Configure Thanks in the Chatter Publisher and Salesforce Mobile App Action Bar](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_thanks_publisher.htm&release=264.0.0&type=5 "You can change the position of the Thanks action in the Chatter publisher and the Salesforce mobile app action bar, or even hide Thanks for specific profiles.")