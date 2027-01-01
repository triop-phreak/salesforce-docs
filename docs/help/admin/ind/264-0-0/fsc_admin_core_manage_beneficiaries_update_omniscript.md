---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2e7abd61f34aa23619c25cb5112e98a5232aa5585273ee39c1848aa86187a6d6
title: Update the Manage Beneficiaries Omniscript
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_manage_beneficiaries_update_omniscript.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_manage_beneficiaries_update_omniscript.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0ab21be7a68bb1e8748ba1062ab4f01676eef78f22e9f83950ee0c9d9162d3ce
description: Replace the name of the service process in the cloned version of the FSCWlth/ManageBeneficiaries Omniscript with your service process definition API name.
products:
  - Financial Services
release: "264"
---
# Update the Manage Beneficiaries Omniscript

Replace the name of the service process in the cloned version of the FSCWlth/ManageBeneficiaries Omniscript with your service process definition API name.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d241136e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d241136e57 ">To update the Manage Beneficiaries Omniscript:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241136e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

Before you begin:

- [Enable the Omnistudio Metadata setting](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_omnistudio_metadata_api_support.htm&language=en_US).
- [Disable the Omnistudio Managed Package Runtime setting](https://help.salesforce.com/s/articleView?id=xcloud.os_enable_standard_omnistudio_runtime.htm&language=en_US).

1. From the App Launcher, find and select **Omnistudio**.
2. In the Omnistudio app, from the navigation bar, select **Omniscripts**.
3. Select the **FSCWlth/ManageBeneficiaries** Omniscript.
4. Click **Deactivate**.
    
    You can make changes only when an Omniscript is deactivated.
5. Click **CreateCase - Integration Procedures Action**.
    1. Expand **Remote Properties**.
    2. In Extra Payload, replace the svcCatalogItemDefApiNameUpdate value with the API Name of your Service Process Definition that you provided when you [created the Manage Beneficiaries service process from a template](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_manage_beneficiaries_create_service_process_from_template.htm&release=264.0.0&type=5 "Create a unique version of the Manage Beneficiaries service process to provide a personalized and seamless experience for your users.").