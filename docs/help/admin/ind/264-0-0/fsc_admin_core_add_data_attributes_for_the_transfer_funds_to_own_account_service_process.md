---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5c4e478442da3ed4e6e2bce3c0e877e1c26184b4dd0e7fd47a97b9cbb3f3b8e4
title: Add Data Attributes for the Transfer Funds to Own Account Service Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_core_add_data_attributes_for_the_transfer_funds_to_own_account_service_process.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_core_add_data_attributes_for_the_transfer_funds_to_own_account_service_process.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 16f75115f9d48c8a22626a58f588b82739d2dadbdbbe86a4867c513a8d2710eb
description: Create data attributes to store information that a customer provides. The Transfer Funds to Own Account service process has predefined data attributes. However, to capture the recurring payment details associated with a fund transfer, add the Recurring Payment Option data attribute of type Base with the base object as Fund Transfer Request.
products:
  - Financial Services
release: "264"
---
# Add Data Attributes for the Transfer Funds to Own Account Service Process

Create data attributes to store information that a customer provides. The Transfer Funds to Own Account service process has predefined data attributes. However, to capture the recurring payment details associated with a fund transfer, add the Recurring Payment Option data attribute of type Base with the base object as Fund Transfer Request. 

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d293803e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d293803e38 ">To
              add attributes:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d293803e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Service Process Studio, and then click **Service Process Studio**.
2. Edit a service process or create one.
3. Select **Data Attributes**, and then click **New Data Attribute**.
    
    Before you update a flow, deactivate it.
4. Enter Recurring Payment Option as name for the attribute and recurring\_payment\_option as API name.
5. Select the attribute type as **Base**.
6. Select the base object as **Fund Transfer Request**.
7. Select the field identifier as **Recurring Payment Option**.
8. Select the data type as **Picklist**.
9. If needed, select a parent attribute.
10. If needed, enter a default value and description.
11. Optionally, select **Required**.
12. Click **Add**.
13. Save your changes, and activate the service process.