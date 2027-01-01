---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82ab29a0b91d2c880d0065950fb8fffcc8fcf1d6236d770648d57132614f0a0e
title: Add Data Attributes for the Stop Check Payment Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_data_attributes_stop_check_payment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_data_attributes_stop_check_payment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e93eace1e1f60186a3122c56d16f97b502d44af500534bf091dd8a35a29b9913
description: You can create data attributes to store information that a customer provides. The Stop Check Payment service process has predefined data attributes. You can create more as needed to meet the needs of your business.
products:
  - Financial Services
release: "264"
---
# Add Data Attributes for the Stop Check Payment Service Process

You can create data attributes to store information that a customer provides. The Stop Check Payment service process has predefined data attributes. You can create more as needed to meet the needs of your business.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d241285e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d241285e38 ">To
              add attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d241285e38 ">Customize Application</td>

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