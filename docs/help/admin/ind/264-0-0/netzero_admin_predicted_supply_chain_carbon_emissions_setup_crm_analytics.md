---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1d2d90771f27d4cd377fe8638472a36ab2e67d40715f9ef520f4b70c68701902
title: Enable CRM Analytics and Assign Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_predicted_supply_chain_carbon_emissions_setup_crm_analytics.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_predicted_supply_chain_carbon_emissions_setup_crm_analytics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 01bd2b6672032424e0f657b00666d8f1e8a3924f982fe29d4bd481241d4d9006
description: Enable CRM Analytics and assign the required permissions to admins and users. Set field-level security for the fields that are used by the CRM Analytics apps created by using the External Data to Predict Supply Chain Emissions template and the Prediction of Supply Chain Emissions template.
products:
  - Net Zero
release: "264"
---
# Enable CRM Analytics and Assign Permissions

Enable CRM Analytics and assign the required permissions to admins and users. Set field-level security for the fields that are used by the CRM Analytics apps created by using the External Data to Predict Supply Chain Emissions template and the Prediction of Supply Chain Emissions template.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Developer</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with the CRM Analytics for Net Zero add-on license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10591e78">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10591e78 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10591e78 ">
              <p>Assign Permission Sets AND </p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10591e78 ">To set field-level security:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10591e78 ">
              <p>Manage Profiles and Permission Sets AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. [Enable CRM Analytics](https://help.salesforce.com/s/articleView?id=analytics.bi_help_setup_basic.htm&type=5&language=en_US).
2. Assign admins the Net Zero Analytics Admin permission set to create and manage the app.
3. Assign the Net Zero Analytics User permission set to users who only need read access to dashboards installed by the app.
4. Give the Analytics Cloud Integration User profile access to all fields that the CRM Analytics apps use. For more information on the fields that the apps use, see [Sync Your Local Data](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_predicted_supply_chain_carbon_emissions_local_data.htm&release=264.0.0&type=5 "Predict carbon emissions from supply chain activities by using data from the Scope 3 Procurement Item records and the Procurement Emissions Factor Set Item records.").

#### See Also

- [Set Field Permissions in Permission Sets and Profiles](https://help.salesforce.com/articleView?id=platform.users_profiles_fls.htm&type=5&language=en_US)