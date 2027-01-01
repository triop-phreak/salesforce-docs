---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7e563861e37f371f8123924a9b61106e7aac5ae065a8587e7ab182cd018c3c1
title: CPQCartCheckoutMessages Interface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_cpqcartcheckoutmessages_interface_653358.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_cpqcartcheckoutmessages_interface_653358.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27057eef6323154656b1ddd6d23bed287ecf43758159da4586d5a2b72e07455f
description: Allows you to customize the checkout experience by providing a way to override the various checkout-related flags and messages.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CPQCartCheckoutMessages Interface

Allows you to customize the checkout experience by providing a way to override the various checkout-related flags and messages.

This interface supports pre- and post-processing hooks. For information about implementing pre- and post-processing hooks, see .

## Namespace

vlocity\_cmt

## Signature

Loosely typed

```
public Boolean invokeMethod(String methodName, Map < String, Object > input, Map < String, Object > output, Map < String, Object > options)
```

## Default Implementation

CPQCartCheckoutMessagesImpl Class

## Other Implementations

None

## Usage

This default implementation is triggered in CPQ checkout APIs and the following multi-site processes:

- Apply-To-Group batch
- refreshCartMSMessage
- runCartValidation.

## Methods

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d304500e112">Method</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d304500e114">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d304500e112 ">
              <p style="margin-bottom:0;"> CPQCartCheckoutMessagesImpl:canCheckOutMessages Method
              </p>
            </td>
            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d304500e114 ">
              <p style="margin-bottom:0;">Returns the list of messages along with the Boolean value for each message.</p>
            </td>
          </tr>
        </tbody>
      </table>

## Example Implementation

This example shows how the canCheckOutCartMessages method is used to return the list of checkout messages along with a Boolean value for each message.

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