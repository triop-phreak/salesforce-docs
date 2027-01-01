---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: deba0074a44c1a68bc60e32305eec92ef7151a36d984e82c5e92dc3969cbf7d5
title: Considerations for Setting Up WDC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/workcom_impl_prereqs.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.workcom_impl_prereqs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 14fc92bff87e857088552dc9084fd1b44d9e128a65ff9a9e916b67188fe4ea56
description: Plan out your implementation before enabling WDC in your organization.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Setting Up WDC

Plan out your implementation before enabling WDC in your organization.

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
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d22403e84">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22403e84 ">To enable WDC features:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22403e84 ">Customize Application</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22403e84 ">To assign permission sets:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22403e84 ">Assign Permission Sets</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22403e84 ">To assign profiles:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22403e84 ">Manage Users</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22403e84 ">To set field-level security:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22403e84 ">
            <p>Manage Profiles and Permission Sets</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Customize Application</p>
          </td>

        </tr>
      </tbody>
    </table>

Before beginning the implementation process, Salesforce must enable WDC permissions and provision WDC licenses for your organization. Contact Salesforce to coordinate this with you. Meanwhile, check if your organization has available WDC licenses: in Setup, enter Company Information in the Quick Find box, then select **Company Information**, and check for WDC User under **Feature Licenses**.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)

Note We recommend that you enable Chatter regardless of the edition your org is using. Many WDC features use the Chatter feed to notify and interact with users. To confirm that Chatter is enabled, from Setup, enter Chatter Settings in the Quick Find box, then select **Chatter Settings**, and verify that Chatter Settings is enabled.

When using WDC features in the mobile app, you can’t create custom badges.

#### See Also

- [Assign a WDC Administrator](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_assign_admin.htm&release=264.0.0&type=5 "Before enabling WDC in your organization, you must assign a WDC user feature license to the person who will be the system administrator and responsible for setting up WDC for your organization.")