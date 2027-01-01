---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81513a62f212beac78fb3d5fd900aee4da64d97176b18031a77447be5db35f41
title: Enable CRM Analytics and Assign Permission Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_analytics_stationary_asset_templates_prerequisites.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_stationary_asset_templates_prerequisites.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 763df64d773d07685a9366088d058d3e057f250305028c7cdbb0d6e003276dae
description: Enable CRM Analytics, assign permission sets to admins and users, and set field-level security for all the required fields.
products:
  - Net Zero
release: "264"
---
# Enable CRM Analytics and Assign Permission Sets

Enable CRM Analytics, assign permission sets to admins and users, and set field-level security for all the required fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17386e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17386e72 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17386e72 ">
              <p>Assign Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17386e72 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17386e72 ">
              <p>Manage Profiles and Permission Sets</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Enable CRM Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_help_setup_basic.htm&type=5&language=en_US).
2. Assign admins the Net Zero Analytics Admin permission set to create and manage the External Stationary Asset Data app and the Stationary Asset Energy Consumption app.
3. Assign the Net Zero Analytics User permission set to users who need only read access to dashboards installed by the app.
4. Give the Analytics Cloud Integration User profile access to all the fields used by the app created using the Stationary Asset Energy Consumption template. For more information about the fields used by the app and field level security, see [Sync Data from Necessary Objects](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_stationary_asset_templates.htm&release=264.0.0&type=5 "The Einstein Discovery model needs features from specific objects to generate predictions about the carbon emissions and fuel consumption of stationary assets for a specific year.") and [Field Permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US).

#### See Also

- [Application Connectors](https://help.salesforce.com/articleView?id=analytics.bi_integrate_connectors_application_group.htm&type=5&language=en_US)
- [_Salesforce Help:_: Upload a CSV File to Create a Dataset](https://help.salesforce.com/articleView?id=analytics.bi_dataset_create.htm&type=5&language=en_US)
- [Create an App to Sync Imported External Stationary Asset Data with CRM Analytics](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_analytics_create_external_stationary_asset_data_app.htm&release=264.0.0&type=5 "If you created a remote connection to import your external stationary asset data into CRM Analytics, sync the data with CRM Analytics by creating an app by using the External Stationary Asset Data template.")