---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b561a0b5057795f9424a918b09059a92cda3bbf0baec9736c012dfd82fd67f76
title: Add Data Attributes for the Request Statement Copies Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_data_attributes_for_the_request_statement_copies_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_data_attributes_for_the_request_statement_copies_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d765ef426c13f7b773f7faa1ec303ce3a87c15f9bb7216fc46a275759e8bd2d
description: You can create data attributes to store information that a customer provides. The Request Statement Copies service process has predefined data attributes. You can create more as needed to meet the needs of your business.
products:
  - Financial Services
release: "264"
---
# Add Data Attributes for the Request Statement Copies Service Process

You can create data attributes to store information that a customer provides. The Request Statement Copies service process has predefined data attributes. You can create more as needed to meet the needs of your business.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d278386e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d278386e38 ">To
              add attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d278386e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Service Process Studio, and then click **Service Process Studio**.
2. Edit a service process or create one.
3. Select **Data Attributes**, and then click **New Data Attribute**.
    
    Before you update a flow, deactivate it.
4. Enter a name for the attribute and an API name.
5. Select the attribute type.
6. Select the data type.
7. If needed, select a parent attribute.
8. If needed, enter a default value and description.
9. Optionally, select **Required**.
10. Click **Add**.
11. Save your changes, and activate the service process.

#### See Also

- [Service Process Studio Basics](https://help.salesforce.com/s/articleView?id=ind.spd_service_process_studio.htm&type=5&language=en_US)