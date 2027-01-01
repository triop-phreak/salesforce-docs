---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aef7766be3a3b12490898a73179beafbad69774479b0641c96b167c3f7f8099f
title: Assign WDC Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/workcom_impl_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.workcom_impl_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 331a22d4e9e06415a995913ddc60b7b9f16f3003c7205e4e84a65b53e8745ba7
description: After granting access to WDC features with permission sets or profiles, assign users a WDC license.
products:
  - Sales Cloud
release: "264"
---
# Assign WDC Licenses

After granting access to WDC features with permission sets or profiles, assign users a WDC license.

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

WDC has two types of licenses.

- WDC Only user licenses are for users who don’t have a Salesforce license and will only use the WDC features in your organization.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)
    
    Note WDC Only user licenses have limited administrator functionality. Assign WDC User Feature licenses instead for users who will be administering performance summary cycles or other WDC features.
- WDC User Feature licenses are for users who also have a Salesforce license.

You may want to configure WDC features before assigning licenses to all users. For example, you may want to initially limit licenses to WDC administrators to avoid exposing certain features prior to your launch date.

- **[Assign WDC Only User Licenses](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_assign_user_license.htm&release=264.0.0&type=5)**  
    Assign a WDC Only license to users who don’t have a Salesforce license and will only use WDC.
- **[Assign WDC User Feature Licenses](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_assign_feature_license.htm&release=264.0.0&type=5)**  
    Assign a WDC User Feature license to users who also have a Salesforce license.

#### See Also

- [Configure WDC Features](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_feature_overview.htm&release=264.0.0&type=5 "Configure the Recognition and Skills features.")