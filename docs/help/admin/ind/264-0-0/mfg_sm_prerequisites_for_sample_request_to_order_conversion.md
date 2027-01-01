---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ccc0130bfb5b6d1fc49ca325514142d79a60484efdedee76465ce10c7640f52
title: Prerequisites for Converting Sample Requests to Fulfillment Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_sm_prerequisites_for_sample_request_to_order_conversion.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_sm_prerequisites_for_sample_request_to_order_conversion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2d23807ccbdb1027a92739d2d58f6df6c1a9c7fa921f518ce13e76b38a431f9
description: Before converting a sample request into an order for sample fulfillment, ensure the following configurations and requirements are met.
products:
  - Manufacturing
release: "264"
---
# Prerequisites for Converting Sample Requests to Fulfillment Orders

Before converting a sample request into an order for sample fulfillment, ensure the following configurations and requirements are met.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d112490e67">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112490e67 ">To enable features: </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112490e67 ">Customize Application user permission</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112490e67 ">To configure sample management and convert sample request to sample
            order:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112490e67 ">Manufacturing Sample Management User </td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d112490e67 ">To manage context definitions: </td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d112490e67 ">Context Service Admin permission set</td>

        </tr>
      </tbody>
    </table>

- Enable Sample Management: The Sample Management must be enabled in your org. See [Sample Management](https://help.salesforce.com/s/articleView?id=ind.mfg_sample_management_setup_using_salesforce_go.htm&type=5&language=en_US)
- Configure Context Service: Enable Context Service to map the Sample Request and Order objects. See [Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service.htm&type=5&language=en_US). Ensure that the predefined context definition SampleRequestConversion is activated.
- Assign Permissions: Ensure all relevant users are assigned the Manufacturing Sample Management User permission set.
- Approval Status: Verify that the sample request is in the Approved status (or a relevant status defined by your business process) before initiating the move to the order stage.
- Price Book Association: Products included in the sample request must have valid Price Book Entries in the associated Price Book to be eligible for conversion.
- Custom Products (PRS): If a Sample Request contains a Custom Product (PRS), ensure a corresponding Standard Product and Price Book Entry are created and linked before conversion. The Order object requires a standard Product2 reference to complete the transaction.
- Add the Conversion Action to Page Layouts

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/images/icon_note.png)

Note During the conversion process, the system automatically filters products. Only items with a valid entry in the selected Price Book are converted into Order Products; all others are excluded.

- **[Context Definition for Sample Request Conversion Processes](https://help.salesforce.com/s/articleView?id=ind.mfg_sm_context_def_for_sample_request_conversion.htm&release=264.0.0&type=5)**  
    Use the predefined context definition, SampleRequestConversion, to automatically map and transfer data when converting a sample request into an order for sample fulfillment. The SampleRequestConversion context definition consists of a canonical data structure, mappings to data sources, and context tags to enable seamless data flow between the sample request and fulfillment lifecycle.
- **[Add the Conversion Action to Page Layouts](https://help.salesforce.com/s/articleView?id=ind.mfg_sm_add_the_conversion_action_to_page_layouts.htm&release=264.0.0&type=5)**  
    To allow users to initiate the conversion, you must manually add the Convert Sample Request to Order action to the Sample Request record header. This makes the button visible to sales reps directly on the record they are evaluating.