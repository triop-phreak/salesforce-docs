---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 418e9402d3ded5066776c524c5cf05e04f44eb45b561f84923daf2f55af12e9d
title: Add Data to the Review Cart and Shipping Address Steps (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_add_data_to_the_review_cart_and_shipping_address_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_add_data_to_the_review_cart_and_shipping_address_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 981acba3b1ae2438a593680a058a978a7777658b136baeeeed2d9b96c7172ff0
description: For the managed package runtime, the Messaging Framework of the Review Cart and Shipping Address steps stores the data format for the selected device. For the example, only the DeviceName is a merge field. The remaining values are hard-coded.
products:
  - Omnistudio
release: "264"
---
# Add Data to the Review Cart and Shipping Address Steps (Managed Package)

For the managed package runtime, the Messaging Framework of the Review Cart and Shipping Address steps stores the data format for the selected device. For the example, only the DeviceName is a merge field. The remaining values are hard-coded.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

1. Click the **Review Cart** step.
2. In the Messaging Framework properties for the step, make sure the **Window postMessage**, **Pub/Sub**, and **Session Storage** boxes are checked.
3. Add the following Message Key/Value pairs:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d253867e79">
                  <p style="margin-bottom:0;">Key</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d253867e85">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d253867e79 ">
                  <p style="margin-bottom:0;">eventName</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d253867e85 ">
                  <p style="margin-bottom:0;">checkout</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d253867e79 ">
                  <p style="margin-bottom:0;">currencyCode</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d253867e85 ">
                  <p style="margin-bottom:0;">USD</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d253867e79 ">
                  <p style="margin-bottom:0;">eventAction</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d253867e85 ">
                  <p style="margin-bottom:0;">checkout</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d253867e79 ">
                  <p style="margin-bottom:0;">category</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d253867e85 ">
                  <p style="margin-bottom:0;">Ecommerce</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d253867e79 ">
                  <p style="margin-bottom:0;">action</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d253867e85 ">
                  <p style="margin-bottom:0;">Checkout</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d253867e79 ">
                  <p style="margin-bottom:0;">checkoutStep</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d253867e85 ">
                  <p style="margin-bottom:0;">1</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Key" class="slds-cell-wrap" style="vertical-align:top;" headers="d253867e79 ">
                  <p style="margin-bottom:0;">productDetails</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d253867e85 ">
                  <p style="margin-bottom:0;">(leave blank)</p>
                </td>

              </tr>
            </tbody>
          </table>
4. Open the JSON Editor and replace the `null` value or empty quotes after the `productDetails` node with the following JSON array:
    
    ```
    [
      {
        "name": "%DeviceName%",
        "price": 699,
        "brand": "Apple",
        "category": "Mobile",
        "variant": "Black",
        "list": "Search Results",
        "quantity": 1,
        "shipping": 19.9,
        "tax": 17.35,
        "revenue": 736.25
      }
    ]
    ```
5. Exit the JSON Editor.
6. Repeat this procedure for the **Shipping Address** step. Add the same data, except assign a `checkoutStep` value of `2`.

What’s next: [Add Data to the Provide Payment Step (Managed Package)](https://help.salesforce.com/s/articleView?id=xcloud.os_add_data_to_the_provide_payment_step.htm&release=264.0.0&type=5 "For the managed package runtime, the Messaging Framework of the Provide Payment step stores the data format for the selected device. For the example, only the DeviceName is a merge field. The remaining values are hard-coded.").