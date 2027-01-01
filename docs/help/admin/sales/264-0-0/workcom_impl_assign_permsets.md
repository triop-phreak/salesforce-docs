---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f92a8e9601b78283817056be9c3db44ff7b8d9926f447b0147bcd36f3841c6b3
title: Assign WDC Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/workcom_impl_assign_permsets.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.workcom_impl_assign_permsets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4351dee907fa9a851fd3578883cffb2f07a445713a8deaa46fd0cd8fb42386ee
description: Assign permission sets with WDC access to your users from Setup.
products:
  - Sales Cloud
release: "264"
---
# Assign WDC Permission Sets

Assign permission sets with WDC access to your users from Setup.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d81385e86">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d81385e86 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d81385e86 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

Before you can assign permission sets to your users, you must create permission sets with WDC access. Refer to [Recommended WDC Permission Sets](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_permission_sets.htm&release=264.0.0&type=5 "Create different permission sets for different types of WDC users.") for more information.

1. From Setup, enter Users in the Quick Find box, then select **Users**.
2. Select a user.
3. In the Permission Set Assignments related list, click **Edit Assignments**.
4. To assign a permission set, select it from the Available Permission Sets box and click **Add**. To remove a permission set assignment, select it from the Enabled Permission Sets box and click **Remove**.
    
    You can also assign permission sets to many users at the same time. For more information, see “Assign a Permission Set to Multiple Users” in the Salesforce Help.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)
    
    Note Some permissions require users to have a permission set license before you can grant the permissions. For example, if you add the Use Identity Connect user permission to the Identity permission set, you can assign only users with the Identity Connect permission set license to the permission set.
5. Click **Save**.

- **[Recommended WDC Permission Sets](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_permission_sets.htm&release=264.0.0&type=5)**  
    Create different permission sets for different types of WDC users.

#### See Also

- [Recommended WDC Permission Sets](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_permission_sets.htm&release=264.0.0&type=5 "Create different permission sets for different types of WDC users.")
- [Recommended WDC Profiles](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_profiles.htm&release=264.0.0&type=5 "Create different profiles for different types of WDC users.")
- [Assign WDC Profiles](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_assign_profiles.htm&release=264.0.0&type=5 "Assign profiles with WDC access to your users from Setup.")
- [Assign WDC Licenses](https://help.salesforce.com/s/articleView?id=sales.workcom_impl_licenses.htm&release=264.0.0&type=5 "After granting access to WDC features with permission sets or profiles, assign users a WDC license.")