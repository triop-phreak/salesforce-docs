---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1448f0bc1ef5a35d010843bb90bc6afe401a247dd6170f8e59627e83b37a6547
title: Enable CRM Analytics and Assign Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_admin_analytics_order_forecasting_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_admin_analytics_order_forecasting_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab391f077656feb7912a744eee840a9e852bb7478241832f5806c1fd0bb1b755
description: Enable CRM Analytics, assign permission sets to admins and users, and set field-level security for all the required fields.
products:
  - Manufacturing
release: "264"
---
# Enable CRM Analytics and Assign Permission Sets

Enable CRM Analytics, assign permission sets to admins and users, and set field-level security for all the required fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d70032e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70032e69 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70032e69 ">Assign Permission Sets AND View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d70032e69 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d70032e69 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Assign admins the permissions required to create and manage the Advanced Account Forecasting Analytics for Manufacturing apps.
2. Assign users the permissions required to view the Advanced Account Forecasting Analytics for Manufacturing apps.
3. Enable CRM Analytics.
4. To give the Analytics Cloud Integration User profile access to all the fields that the app uses, perform these steps for all the fields on all the objects that the template uses:
    1. From Setup, in Object Manager, click an object that's used in the Order Forecasting for Manufacturing template.
    2. Click **Fields & Relationships**.
    3. Click the field name, and then click **Set Field-Level Security**.
    4. For the Analytics Cloud Integration User profile, select **Visible**, and then save your changes.

You can create the app using the out-of-the-box template to generate statistical order forecasts.

#### See Also

- [Assign Admin Permissions for Advanced Account Forecasting Analytics for Manufacturing](https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_admin_analytics_assign_admin_perm.htm&release=264.0.0&type=5 "Allow admins to create and manage the Advanced Account Forecasting Analytics for Manufacturing app by assigning them the necessary permissions.")
- [Assign User Permissions for Advanced Account Forecasting Analytics for Manufacturing](https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_admin_analytics_assign_user_perm.htm&release=264.0.0&type=5 "Allow your users to view the Advanced Account Forecasting Analytics for Manufacturing app by assigning them the necessary permissions.")
- [Enable CRM Analytics](https://help.salesforce.com/s/articleView?id=ind.mfg_aaf_admin_analytics_enable_tcrm.htm&release=264.0.0&type=5 "Before you create the Advanced Account Forecasting Analytics for Manufacturing app, enable CRM Analytics in your org.")