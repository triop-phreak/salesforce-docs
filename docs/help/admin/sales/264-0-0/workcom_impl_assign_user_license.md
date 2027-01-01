---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f2862d5bfc872cc75e46a0ec501d14c83a1055afdabb315716a988158e18eb65
title: Assign WDC Only User Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/workcom_impl_assign_user_license.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.workcom_impl_assign_user_license.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1cfb019b1c22d5114a65c9221d98977cd3aa05e1b6ede3a9d395f589b63ea2f7
description: Assign a WDC Only license to users who don’t have a Salesforce license and will only use WDC.
products:
  - Sales Cloud
release: "264"
---
# Assign WDC Only User Licenses

Assign a WDC Only license to users who don’t have a Salesforce license and will only use WDC.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34951e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34951e86 ">To assign user licenses:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34951e86 ">Manage Users</td>

          </tr>
        </tbody>
      </table>

WDC Only user licenses have limited administrator functionality. Assign WDC User Feature licenses instead for users who will be administering WDC features.

1. From Setup, enter Users in the Quick Find box, then select **Users**.
2. Click **Edit** next to a user.
3. From the **User License** drop-down, select **WDC Only**.
4. Click **Save**.

#### See Also

- [Assign WDC Licenses](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_licenses.htm&release=264.0.0&type=5 "After granting access to WDC features with permission sets or profiles, assign users a WDC license.")
- [Assign WDC User Feature Licenses](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_assign_feature_license.htm&release=264.0.0&type=5 "Assign a WDC User Feature license to users who also have a Salesforce license.")