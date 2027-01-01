---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c0be85c32dd9cfa92d446bae3091633ad730da26fc700a724ea31a78506fadf
title: Implement an Object State Definition for Order Lifecycle Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_create_object_state_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_create_object_state_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d04fc304dc3c16bc7ff69b77c7b8b6b8948fe754bfcc565cdf0f1ba0630463ad
description: Establish the foundation for managing an order through its lifecycle by defining object state values and valid transitions. Object state definitions help you to control the progression of orders and establish a clear fulfillment process within Revenue Cloud.
products:
  - Revenue Cloud
release: "264"
---
# Implement an Object State Definition for Order Lifecycle Management

Establish the foundation for managing an order through its lifecycle by defining object state values and valid transitions. Object state definitions help you to control the progression of orders and establish a clear fulfillment process within Revenue Cloud.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Transaction Management is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120035e75">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120035e75 ">To create object state definitions for orders:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120035e75 ">
              <ul>
                <li>View on orders</li>

                <li>Create on object state definitions</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Configure the state model for orders by selecting the reference object and specifying the application context.

1. From the App Launcher, find and select **Object State Definition**.
2. Enter a name for the definition, for example, Order Lifecycle Management.
3. Select **Order** for the reference object.
4. Select **Status** for the Reference Field.
5. Enter RevenueLifecycleManagement for the Application Usage Type.
6. Enter information for Additional Field and Additional Field Value to apply this definition only to a subset of Revenue Cloud order records.
    - For example, create two object state definitions to use different lifecycles for B2B and B2C orders.
    - For the B2B definition, set Additional Field to Channel\_\_c and Additional Field Value to B2B.
    - For the B2C definition, set Additional Field to Channel\_\_c and Additional Field Value to B2C.
7. Save your changes.