---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6356dca5fc1ef525d3c05464e7d7692ef3cb096365fe1f22bd13545d6f518f9e
title: Add Data Attributes for the Manage Beneficiaries Retail Banking Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_data_attributes_for_the_manage_beneficiaries_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_data_attributes_for_the_manage_beneficiaries_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e04a6c1ce759d52086c7db00db219749722a5b1fc7b25c5cadf68e108c9965d
description: Create data attributes to store the information that a customer provides. The Manage Beneficiaries service process has predefined data attributes. Create more data attributes based on your business needs.
products:
  - Financial Services
release: "264"
---
# Add Data Attributes for the Manage Beneficiaries Retail Banking Service Process

Create data attributes to store the information that a customer provides. The Manage Beneficiaries service process has predefined data attributes. Create more data attributes based on your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d227647e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d227647e57 ">To add attributes:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d227647e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Service Process Studio, and then click **Service Process Studio**.
2. Edit a service process or create one.
    
    Before you update a service process, deactivate it.
3. Select **Data Attributes**, and then click **New Data Attribute**.
4. Enter a name and an API name for the attribute.
5. Select the attribute type.
6. Select the data type.
7. If needed, select a parent attribute.
8. If needed, enter a default value and description.
9. If needed, select **Required**.
10. Click **Add**.
11. Save your changes, and activate the service process.

#### See Also

- [Salesforce Help: Service Process Studio Basics](https://help.salesforce.com/s/articleView?id=ind.spd_service_process_studio.htm&type=5&language=en_US)