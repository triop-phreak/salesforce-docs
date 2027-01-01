---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d41bf6a292e73d9a5e47a60bd6a8b1ab04a1da701c6368c07345a5c241719a97
title: Add Data Attributes for the Initiate Automated Customer Account Transfer Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_acat_add_data_attributes.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_acat_add_data_attributes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 49b297e87ee7c9b6f3e85c57904fc80e7b1ee38067260d8b2aaabc344a1a7631
description: Create data attributes to store the information that a customer provides. The Initiate Automated Customer Account Transfer service process has predefined data attributes. Create more data attributes based on your business needs.
products:
  - Financial Services
release: "264"
---
# Add Data Attributes for the Initiate Automated Customer Account Transfer Service Process

Create data attributes to store the information that a customer provides. The Initiate Automated Customer Account Transfer service process has predefined data attributes. Create more data attributes based on your business needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d162415e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d162415e71 ">To add attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d162415e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Service Process Studio, and then select **Service Process Studio**.
2. Edit a service process or create one.
3. Click **Deactivate**.
    
    Before you update a service process, you must deactivate it.
4. Select **Data Attributes**, and then click **New Data Attribute**.
5. Enter a name and an API name for the new attribute.
6. Select the attribute type.
7. Select the data type.
8. If needed, select a parent attribute.
9. If needed, enter a default value and description.
10. If needed, select **Required**.
11. Click **Add**.
12. Save your changes, and activate the service process.

#### See Also

- [Service Process Studio Basics](https://help.salesforce.com/s/articleView?id=ind.spd_service_process_studio.htm&language=en_US)