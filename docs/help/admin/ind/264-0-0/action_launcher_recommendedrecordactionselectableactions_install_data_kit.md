---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 65ec3934506d681b63aea4a6ade610d4a6ea10d742ccca994feefd755079dec3
title: Deploy the Recommended Record Selectable Actions Data Kit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/action_launcher_recommendedrecordactionselectableactions_install_data_kit.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.action_launcher_recommendedrecordactionselectableactions_install_data_kit.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44b98ceae62263527bc9774a4a655d32fd98cd32368a8220ac4d42cd71e0d27b
description: To get actions from the Record Action Selectable Item Extract Salesforce object, install deploy the Recommended Record Selectable Actions data kit.
products:
  - Manufacturing
release: "264"
---
# Deploy the Recommended Record Selectable Actions Data Kit

To get actions from the Record Action Selectable Item Extract Salesforce object, install deploy the Recommended Record Selectable Actions data kit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.action_launcher_permissions.htm&amp;release=264.0.0&amp;type=5" title="Users access Action Launcher in their Salesforce org through supported editions, add-ons, and permissions.">required add-ons</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1867e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1867e80 ">To install the data kit:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1867e80 ">
              <p>Data Cloud org and Companion Org: </p>
              <p>Data Cloud Admin</p>
              <p>Record Action Selectable Item Extracts (Read)</p>
              <p style="margin-bottom:0;">Service Excellence Platform User</p>
            </td>

          </tr>
        </tbody>
      </table>

To update the Record Action Selectable Item Extracts object, see [Enable Object and Field Permissions for CRM Connectors](https://help.salesforce.com/s/articleView?id=data.c360_a_crm_enable_object_and_field_permissions.htm&type=5&language=en_US). To enable the Service Excellence Platform User permission, open the System Permission in the System section.

Log in to the Salesforce org where you want to install the Recommended Record Action Selectable Actions data kit.

1. In your target org, under Developer Tools, click **Data Kits.**
2. Find and select the Recommended Record Selectable Actions data kit, and click **Data Kit Deploy**.
3. To deploy the data kit components, select a data space, and add the connection org details of the data bundle.
4. Click **Deploy**.
    
    The deployments follow the order defined in the publisher org. When you package and deploy DMOs in a data kit, their relationships and tags are automatically included if they are defined during the packaging process.
5. To check the deployment status, click **Deployment History**.
    
    If a component fails during deployment, the process stops, and any subsequent components in the sequence aren’t deployed.

After you deploy the data kit, your data stream is created, and the data stream is mapped to data model. To verify that the data kit is installed, in the Data Cloud app, navigate to the Data Streams component, select the data stream to open its detail page, and view the data mapping. See [Deploy Data Kit Components in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_deploy_data_kit_components.htm&type=5&language=en_US).