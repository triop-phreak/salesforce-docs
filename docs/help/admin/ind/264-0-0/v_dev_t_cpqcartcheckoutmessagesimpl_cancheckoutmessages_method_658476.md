---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7de7d5f4be1cd4f6af7162ae55f3892be49f80c739cfea1ad620e1b1aaa8ae27
title: CPQCartCheckoutMessagesImpl:canCheckOutMessages Method
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_cpqcartcheckoutmessagesimpl_cancheckoutmessages_method_658476.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_cpqcartcheckoutmessagesimpl_cancheckoutmessages_method_658476.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 66b1d3a60b3678adaf360f8ae384445c150f97ed1f59e442c135adad20a2fc43
description: Allows you to customize the checkout experience by providing a way to override the various checkout-related flags and messages. This method returns the list of messages along with the Boolean value for each message.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CPQCartCheckoutMessagesImpl:canCheckOutMessages Method

Allows you to customize the checkout experience by providing a way to override the various checkout-related flags and messages. This method returns the list of messages along with the Boolean value for each message.

This interface supports pre- and post-processing hooks. For information about implementing pre- and post-processing hooks, see .

## Interface

CPQCartCheckoutMessages Interface

## Class

CPQCartCheckoutMessagesImpl Class

## Signature

```
public Boolean invokeMethod(String methodName, Map<String, Object> input, Map<String, Object> output, Map<String, Object> options)
```

## Usage

This method is triggered in CPQ checkout APIs and the following multi-site processes:

- Apply-To-Group batch
- refreshCartMSMessage
- runCartValidation.

## Parameters

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d252006e93">
              <p style="margin-bottom:0;">Parameter</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d252006e98">
              <p style="margin-bottom:0;">Data Type</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d252006e103">
              <p style="margin-bottom:0;">Description</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d252006e93 ">
              <p style="margin-bottom:0;">input</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d252006e98 ">
              <p style="margin-bottom:0;">Map</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d252006e103 ">
              <p style="margin-bottom:0;">Map &lt;String, Object&gt;&nbsp;of the required input parameters for the method.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d252006e93 ">
              <p style="margin-bottom:0;">output</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d252006e98 ">
              <p style="margin-bottom:0;">Map</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d252006e103 ">
              <p style="margin-bottom:0;">Map &lt;String, Object&gt; to store the result value.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d252006e93 ">
              <p style="margin-bottom:0;">options</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d252006e98 ">
              <p style="margin-bottom:0;">Map</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d252006e103 ">
              <p style="margin-bottom:0;">Map &lt;String, Object&gt; of the optional input parameters for the method.</p>
            </td>
          </tr>
          <tr class="">
            <td data-label="Parameter" class="slds-cell-wrap" style="vertical-align:top;" headers="d252006e93 ">
              <p style="margin-bottom:0;">methodName</p>
            </td>
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d252006e98 ">
              <p style="margin-bottom:0;">String</p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d252006e103 ">
              <p style="margin-bottom:0;">The name of the method that you want to use. In this case: canCheckOutCartMessages</p>
            </td>
          </tr>
        </tbody>
      </table>

## Input Data

The cartId must be provided as input.

## Output Data

This method returns the list of messages along with the Boolean value for each message.

```
 Map < String, Object > canCheckoutMap = new Map < String, Object > {
    'canCheckoutDiscounts' => true,
    'canCheckOut' => true, 
                // 'messages' => msgs,
                'isCartActivated' => true
        };
```

## Example

Example of implementing this method.

```
global class SampleCPQCartCheckoutMessagesImpl implements vlocity_cmt.VlocityOpenInterface {
  public Boolean invokeMethod(String methodName, Map < String, Object > input, Map < String, Object > output, Map < String, Object > options) {
    if (methodName.equals('canCheckOutCartMessages')) {
      canCheckOutCartMessages(input, output, options);
      return true;
    }
    return false;
  }

  private void canCheckOutCartMessages(Map < String, Object > input, Map < String, Object > output, Map < String, Object > options) {
    Id cartId = (Id) input.get('cartId');

    /* 
     * Query the cart-details with cartId and perform your logic to set the below flags accordingly
     */

    //List<vlocity_cmt.JSONMessage> msgs; //Read from output and manipulate it

    Map < String, Object > canCheckoutMap = new Map < String, Object > {
      'canCheckoutDiscounts' => true,
      'canCheckOut' => true,
      // 'messages' => msgs,
      'isCartActivated' => true
    };
    output.put('canCheckoutMap', canCheckOutMap);
  }
}
```