---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81a78a0aa0e52b75c62fd95d0496d408bc2887c32dbfc5c09deded9bc57b247a
title: Add Data Attributes for the Set Up Required Minimum Distribution Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_required_minimum_distribution_add_data_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_required_minimum_distribution_add_data_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54eb5ca0bff1b3f4c015c432c0d73ed653d3b287b485e5e75205bc21f1ae53ef
description: Create data attributes to store information that a customer provides. The Set Up Required Minimum Distribution service process has predefined data attributes. Create more data attributes based on your business needs.
products:
  - Financial Services
release: "264"
---
# Add Data Attributes for the Set Up Required Minimum Distribution Service Process

Create data attributes to store information that a customer provides. The Set Up Required Minimum Distribution service process has predefined data attributes. Create more data attributes based on your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d368147e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d368147e57 ">To add attributes:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d368147e57 ">Customize Application</td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Service Process Studio, and then click **Service Process Studio**.
2. Edit a service process or create one.
3. Before you update a service process, deactivate it.
4. Select **Data Attributes**, and then click **New Data Attribute**.
5. Enter a name and an API name for the attribute.
6. Select the attribute type.
7. Select the data type.
8. If necessary, select a parent attribute.
9. If necessary, enter a default value and description.
10. If necessary, select **Required**.
11. Click **Add**.
12. Save your changes and activate the service process.

#### See Also

- [Service Process Studio Basics](https://help.salesforce.com/s/articleView?id=ind.spd_service_process_studio.htm&language=en_US)