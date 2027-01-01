---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5b9d79d00fecda8d0c45de6d16703cfe85b3d7e10cdad8a2f4360ded0dec83b
title: Use the Order Return via API Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_admin_api_event_order_return.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_admin_api_event_order_return.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c8e44729364ecda67cf02eb50505e8497ffd26e6101327573244ad7a7dc1824
description: Trigger automation flows when customers initiate returns in your external commerce system, enabling automated return confirmations and processing communications.
products:
  - Marketing
release: "264"
---
# Use the Order Return via API Event

Trigger automation flows when customers initiate returns in your external commerce system, enabling automated return confirmations and processing communications.

### Required Editions

[View supported editions](https://help.salesforce.com/s/articleView?id=mktg.mktg_editions.htm&release=264.0.0&type=5 "Marketing Cloud Next is available in Growth and Advanced editions, and requires Salesforce Enterprise or Unlimited editions. Some features are limited by edition or purchased add-on. All functionality is available in Lightning Experience only.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36228e47">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36228e47 ">To create and manage flows:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36228e47 ">
              <p>Marketing Cloud Admin permission set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Marketing Cloud Manager
                permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

The Order Return via API event enables you to automate marketing actions when customers return orders. Use this event to send return confirmations, provide return updates, and notify customers during refund processing.

1. In Marketing Cloud Next, go to **Flows**.
2. Create a flow with the Order Return event.
    1. Create a new flow and select **Automation Event-Triggered Flow**.
    2. In the Event Library, search for and select **Order Return via API**.
    3. Review the example payload to understand the available return data fields.
        
        The payload includes required fields from these DMOs:
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:37.5%">
                  <col style="width:62.5%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36228e136">Data Model Object (DMO)</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d36228e139">Required Fields</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d36228e136 ">Return Order DMO</td>

                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36228e139 ">Return Order ID (<code>ssot__Id__c</code>)</td>

                  </tr>
                  <tr class="">
                    <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d36228e136 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-sales-order-dmo.html" target="_blank">Sales Order DMO</a></td>

                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36228e139 ">
                      <ul>
                        <li>Order ID (<code>ssot__Id__c</code>)</li>

                        <li>Sold To Customer ID (<code>ssot__SoldToCustomerId__c</code>)</li>

                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d36228e136 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-individual-dmo.html" target="_blank">Individual DMO</a></td>

                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36228e139 ">Individual ID (<code>ssot__Id__c</code>)</td>

                  </tr>
                  <tr class="">
                    <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d36228e136 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-contact-point-email-dmo.html" target="_blank">Contact Point Email DMO</a></td>

                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36228e139 ">Email ID (<code>ssot__Id__c</code>)</td>

                  </tr>
                  <tr class="">
                    <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d36228e136 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-contact-point-phone-dmo.html" target="_blank">Contact Point Phone DMO</a></td>

                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36228e139 ">Telephone ID (<code>ssot__Id__c</code>)</td>

                  </tr>
                  <tr class="">
                    <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d36228e136 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-returnorderproductdmo-dmo.html" target="_blank">Return Order Product DMO</a></td>

                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36228e139 ">Return Order Product ID (<code>ssot__Id__c)</code></td>

                  </tr>
                  <tr class="">
                    <td data-label="Data Model Object (DMO)" class="slds-cell-wrap" style="vertical-align:top;" headers="d36228e136 "><a href="https://developer.salesforce.com/docs/data/data-cloud-dmo-mapping/guide/c360dm-si-productdmo-dmo.html" target="_blank">Product DMO</a></td>

                    <td data-label="Required Fields" class="slds-cell-wrap" style="vertical-align:top;" headers="d36228e139 ">Product ID (<code>ssot__Id__c</code>)</td>

                  </tr>
                </tbody>
              </table>
        
        Here's the payload:
        
        ```
        {
          "inputs": [
            {
              "$Event": {
                "ssot__CreatedDate__c": "DateTime",
                "ssot__CustomerAccountId__c": "String",
                "ssot__DataSourceId__c": "String",
                "ssot__DataSourceObjectId__c": "String",
                "ssot__Id__c": "String",
                "ssot__ReturnOrderStatus__c": "String",
                "ssot__SalesOrderId__c": "String",
                "ssot__TotalAmount__c": "Number",
                "KQ_Id__c": "String",
                "KQ_SalesOrderId__c": "String",
                "ssot__SalesOrder__dlm": {
                  "ssot__CreatedDate__c": "DateTime",
                  "ssot__DataSourceId__c": "String",
                  "ssot__DataSourceObjectId__c": "String",
                  "ssot__Id__c": "String",
                  "ssot__InternalOrganizationId__c": "String",
                  "ssot__Name__c": "String",
                  "ssot__OrderNumber__c": "String",
                  "ssot__OrderStartDate__c": "DateTime",
                  "ssot__SalesOrderStatusId__c": "String",
                  "ssot__SoldToCustomerId__c": "String",
                  "ssot__TotalAmount__c": "Number",
                  "KQ_Id__c": "String",
                  "ssot__Individual__dlm": {
                    "ssot__BirthDate__c": "DateTime",
                    "ssot__CreatedDate__c": "DateTime",
                    "ssot__DataSourceId__c": "String",
                    "ssot__DataSourceObjectId__c": "String",
                    "ssot__ExternalRecordId__c": "String",
                    "ssot__ExternalSourceId__c": "String",
                    "ssot__FirstName__c": "String",
                    "ssot__Id__c": "String",
                    "ssot__LastModifiedDate__c": "DateTime",
                    "ssot__LastName__c": "String",
                    "ssot__PersonName__c": "String",
                    "ssot__Salutation__c": "String",
                    "ssot__TitleName__c": "String",
                    "KQ_Id__c": "String",
                    "ssot__ContactPointEmail__dlm": [
                      {
                        "ssot__DataSourceId__c": "String",
                        "ssot__DataSourceObjectId__c": "String",
                        "ssot__EmailAddress__c": "String",
                        "ssot__Id__c": "String",
                        "ssot__PartyId__c": "String",
                        "KQ_Id__c": "String",
                        "KQ_PartyId__c": "String"
                      }
                    ],
                    "ssot__ContactPointPhone__dlm": [
                      {
                        "ssot__DataSourceId__c": "String",
                        "ssot__DataSourceObjectId__c": "String",
                        "ssot__FormattedE164PhoneNumber__c": "String",
                        "ssot__Id__c": "String",
                        "ssot__PartyId__c": "String",
                        "ssot__TelephoneNumber__c": "String",
                        "KQ_Id__c": "String",
                        "KQ_PartyId__c": "String"
                      }
                    ]
                  }
                },
                "ssot__ReturnOrderProduct__dlm": [
                  {
                    "ssot__CreatedDate__c": "DateTime",
                    "ssot__DataSourceId__c": "String",
                    "ssot__DataSourceObjectId__c": "String",
                    "ssot__Id__c": "String",
                    "ssot__ProductId__c": "String",
                    "ssot__ReturnOrderId__c": "String",
                    "ssot__ReturnReasonCode__c": "String",
                    "ssot__ReturnedQuantityCount__c": "Number",
                    "KQ_Id__c": "String",
                    "KQ_ReturnOrderId__c": "String",
                    "KQ_ProductId__c": "String",
                    "ssot__Product__dlm": {
                      "ssot__CreatedDate__c": "DateTime",
                      "ssot__DataSourceId__c": "String",
                      "ssot__DataSourceObjectId__c": "String",
                      "ssot__Description__c": "String",
                      "ssot__Id__c": "String",
                      "ssot__Name__c": "String",
                      "ssot__PrimaryProductCategory__c": "String",
                      "ssot__PrimaryProductImageURL__c": "String",
                      "ssot__PrimaryProductSubCategoryName__c": "String",
                      "ssot__ProductCode__c": "String",
                      "ssot__ProductFamily__c": "String",
                      "ssot__ProductSKU__c": "String",
                      "ssot__ProductType__c": "String",
                      "KQ_Id__c": "String"
                    }
                  }
                ]
              }
            }
          ]
        }
        ```
    4. Add flow elements to define the actions that should occur when return events are triggered.
        
        For example, add a **Send Email Message** element to send return notifications to customers.
        
        You can map event payload fields to message merge fields, including return statuses and return amounts.
    5. If required, add decision elements to create different actions based on specific return statuses.
        
        For example, send different message templates for Approved and Refunded statuses.
    6. Save the flow with a descriptive name and note the API name for your integration.
    7. Activate the flow to make it ready to receive API triggers.

Configure your external commerce system to trigger the flow when return events occur with a POST request:

```
POST /services/data/<api_version>/actions/custom/flow/flowApiName
```