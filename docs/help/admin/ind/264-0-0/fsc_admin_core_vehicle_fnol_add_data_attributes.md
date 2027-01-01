---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ad517f20272726000b2f03df6eb1cb2dbe11907502e839334fb853c1245bdc1
title: Add Data Attributes for the Initiate Vehicle First Notice of Loss Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_vehicle_fnol_add_data_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_vehicle_fnol_add_data_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f384ffc9e361139e7db67ac56e355985abd094e52a72d6c33099e4334fca4315
description: Create data attributes to store the information that a customer provides. The Initiate Vehicle First Notice of Loss service process has predefined data attributes. Create more data attributes based on your business needs.
products:
  - Financial Services
release: "264"
---
# Add Data Attributes for the Initiate Vehicle First Notice of Loss Service Process

Create data attributes to store the information that a customer provides. The Initiate Vehicle First Notice of Loss service process has predefined data attributes. Create more data attributes based on your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77564e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77564e57 ">To add attributes:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77564e57 ">Customize Application</td>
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

- [Service Process Studio Basics](https://help.salesforce.com/s/articleView?id=ind.spd_service_process_studio.htm&language=en_US)