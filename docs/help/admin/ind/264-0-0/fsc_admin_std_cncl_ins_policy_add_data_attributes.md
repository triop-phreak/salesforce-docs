---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d888b419b293b5812a81bfe1239c330babef8e123e68b77e11428f3300aa6de6
title: Add Data Attributes for the Cancel Insurance Policy Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_std_cncl_ins_policy_add_data_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_std_cncl_ins_policy_add_data_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a3a2d7aff278b6f631413e247b17b169307cada56c5cd481823444bc4c39c4d
description: Create data attributes to store information that a customer provides. The Cancel Insurance Policy service process has predefined data attributes. Create more data attributes based on your business needs.
products:
  - Financial Services
release: "264"
---
# Add Data Attributes for the Cancel Insurance Policy Service Process

Create data attributes to store information that a customer provides. The Cancel Insurance Policy service process has predefined data attributes. Create more data attributes based on your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d130705e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d130705e71 ">To add attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d130705e71 ">Customize Application</td>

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
11. Save your changes and activate the service process.