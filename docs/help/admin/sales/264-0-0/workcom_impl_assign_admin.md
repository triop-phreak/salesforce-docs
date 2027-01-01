---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e0250e7209a62c722ba2446b2ece6f6a48ad5946ed507deb56cf3ec6db95a872
title: Assign a WDC Administrator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/workcom_impl_assign_admin.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.workcom_impl_assign_admin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9122c56bc88cda5ec2fd5a66b1294f856903b4de2ed87ad2c214161fcb80a0b7
description: Before enabling WDC in your organization, you must assign a WDC user feature license to the person who will be the system administrator and responsible for setting up WDC for your organization.
products:
  - Sales Cloud
release: "264"
---
# Assign a WDC Administrator

Before enabling WDC in your organization, you must assign a WDC user feature license to the person who will be the system administrator and responsible for setting up WDC for your organization.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65292e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65292e86 ">To assign a WDC administrator:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65292e86 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

If you’re the administrator setting up WDC, assign the license to yourself.

1. From Setup, enter Users in the Quick Find box, then select **Users**.
2. Find the name of the person who will be the system administrator and click **Edit** next to their name.
3. In the right-hand column, select the **WDC User** checkbox.
4. Click **Save**.

We strongly recommend that you create a separate WDC Administrator profile with limited access because the standard Salesforce System Administrator profile is so powerful.

#### See Also

- [Enable WDC Features](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_enable_prefs.htm&release=264.0.0&type=5 "Administrators can enable preferences for WDC features on the WDC Settings page.")