---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fce2290706b106a7b51fa93c7e2d3aaab7d5cc4a0f40dee518920bf6ca3232b4
title: Create a Conditional Block Example with If-Elseif-Else Logic (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_conditional_block_example_with_if_elseif_else_logic.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_conditional_block_example_with_if_elseif_else_logic.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe58d01d0e587605796889ec8ac571689780f33db92fc0956d3a5d46eb2bcfc6
description: "For the managed package runtime, based on a price and a state code, an Integration Procedure calculates the sales tax and reports the total price. For brevity, only four state codes are included: WA, OR, CA, and NV."
products:
  - Omnistudio
release: "264"
---
# Create a Conditional Block Example with If-Elseif-Else Logic (Managed Package)

For the managed package runtime, based on a price and a state code, an Integration Procedure calculates the sales tax and reports the total price. For brevity, only four state codes are included: WA, OR, CA, and NV.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To download a DataPack of this example for Omnistudio for Managed Packages, click [here](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m0000005uo7/klx2ELjvpM8JvRgX7v6yUwdBMgMJoWZwMNs2.cXCoOM).

The Integration Procedure has these components:

- A Conditional Block, named StateSalesTaxes
- Set Values components within the Conditional Block, named IfCA, IfOR, IfWA, IfNV, and IfOtherState
- Set Values components following the Conditional Block, named CalculateTax and AssembleOutput
- A Response Action, named Response

The Structure panel looks like this:

![The contents of the Structure panel are listed in the preceding text.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/ipcondblock1.png)

To build this Integration Procedure:

1. From the Vlocity Integration Procedures tab, click **New**.
2. Provide an **Integration Procedure Name**, a **Type**, and a **SubType**, and click **Save**.
3. Drag a Conditional Block into the Structure panel, set its **Element Name** to `StateSalesTaxes`, and check **Is If Else Block**.
4. Drag a Set Values component into the Conditional Block and give it the following settings:
    
    1. Set its **Element Name** to `IfCA`.
    2. Under Element Value Map, click **Add Value**. Set the **Element Name** to `CASalesTax` and the **Value** to `0.0866`.
    3. Set the **Response JSON Path** to `CASalesTax`.
    4. Set the **Response JSON Node** to `SalesTax`.
        
        These Response settings copy the `CASalesTax` value to a top-level JSON node named `SalesTax`. A top-level node isn't tied to a particular step. This allows any step to set its value. It also allows any step to access its value using the same path, regardless of which step set its value.
    5. Set the **Execution Conditional Formula** to `State == "CA"`.
5. Repeat the previous step to configure four more Set Values components inside the Conditional Block with the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d236942e248">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d236942e254">
                  <p style="margin-bottom:0;">IfOR</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d236942e260">
                  <p style="margin-bottom:0;">IfWA</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d236942e266">
                  <p style="margin-bottom:0;">IfNV</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d236942e272">
                  <p style="margin-bottom:0;">IfOtherState</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e248 ">
                  <p style="margin-bottom:0;">Element Name</p>
                </td>

                <td data-label="IfOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e254 ">
                  <p style="margin-bottom:0;">IfOR</p>
                </td>

                <td data-label="IfWA" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e260 ">
                  <p style="margin-bottom:0;">IfWA</p>
                </td>

                <td data-label="IfNV" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e266 ">
                  <p style="margin-bottom:0;">IfNV</p>
                </td>

                <td data-label="IfOtherState" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e272 ">
                  <p style="margin-bottom:0;">IfOtherState</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e248 ">
                  <p style="margin-bottom:0;">Element Value Map, Element Name</p>
                </td>

                <td data-label="IfOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e254 ">
                  <p style="margin-bottom:0;">ORSalesTax</p>
                </td>

                <td data-label="IfWA" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e260 ">
                  <p style="margin-bottom:0;">WASalesTax</p>
                </td>

                <td data-label="IfNV" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e266 ">
                  <p style="margin-bottom:0;">NVSalesTax</p>
                </td>

                <td data-label="IfOtherState" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e272 ">
                  <p style="margin-bottom:0;">DefaultSalesTax</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e248 ">
                  <p style="margin-bottom:0;">Element Value Map, Value</p>
                </td>

                <td data-label="IfOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e254 ">
                  <p style="margin-bottom:0;">0</p>
                </td>

                <td data-label="IfWA" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e260 ">
                  <p style="margin-bottom:0;">0.0921</p>
                </td>

                <td data-label="IfNV" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e266 ">
                  <p style="margin-bottom:0;">0.0832</p>
                </td>

                <td data-label="IfOtherState" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e272 ">
                  <p style="margin-bottom:0;">0.07</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e248 ">
                  <p style="margin-bottom:0;">Response JSON Path</p>
                </td>

                <td data-label="IfOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e254 ">
                  <p style="margin-bottom:0;">ORSalesTax</p>
                </td>

                <td data-label="IfWA" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e260 ">
                  <p style="margin-bottom:0;">WASalesTax</p>
                </td>

                <td data-label="IfNV" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e266 ">
                  <p style="margin-bottom:0;">NVSalesTax</p>
                </td>

                <td data-label="IfOtherState" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e272 ">
                  <p style="margin-bottom:0;">DefaultSalesTax</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e248 ">
                  <p style="margin-bottom:0;">Response JSON Node</p>
                </td>

                <td data-label="IfOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e254 ">
                  <p style="margin-bottom:0;">SalesTax</p>
                </td>

                <td data-label="IfWA" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e260 ">
                  <p style="margin-bottom:0;">SalesTax</p>
                </td>

                <td data-label="IfNV" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e266 ">
                  <p style="margin-bottom:0;">SalesTax</p>
                </td>

                <td data-label="IfOtherState" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e272 ">
                  <p style="margin-bottom:0;">SalesTax</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e248 ">
                  <p style="margin-bottom:0;">Execution Conditional Formula</p>
                </td>

                <td data-label="IfOR" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e254 ">
                  <p style="margin-bottom:0;">State == "OR"</p>
                </td>

                <td data-label="IfWA" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e260 ">
                  <p style="margin-bottom:0;">State == "WA"</p>
                </td>

                <td data-label="IfNV" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e266 ">
                  <p style="margin-bottom:0;">State == "NV"</p>
                </td>

                <td data-label="IfOtherState" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e272 ">
                  <p style="margin-bottom:0;">(leave blank)</p>
                </td>

              </tr>
            </tbody>
          </table>
6. Drag a Set Values component after the Conditional Block and set its **Element Name** to `CalculateTax`. Under the Element Value Map, give it the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d236942e510">
                  <p style="margin-bottom:0;">Element Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d236942e516">
                  <p style="margin-bottom:0;">Value</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e510 ">
                  <p style="margin-bottom:0;">Tax</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e516 ">
                  <p style="margin-bottom:0;">=(%Price% * %SalesTax%)</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e510 ">
                  <p style="margin-bottom:0;">TaxRate</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e516 ">
                  <p style="margin-bottom:0;">=(%SalesTax% * 100)</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Element Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e510 ">
                  <p style="margin-bottom:0;">Total</p>
                </td>

                <td data-label="Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d236942e516 ">
                  <p style="margin-bottom:0;">=(%Price% + (%Price% * %SalesTax%))</p>
                </td>

              </tr>
            </tbody>
          </table>
7. Drag a Set Values component after the previous one and set its **Element Name** to `AssembleOutput`. Click **Edit as JSON** and edit the `ElementValueMap` node as follows:
    
    ```
    "elementValueMap": {
        "Output": {
            "Price": "%Price%",
            "State": "%State%",
            "Tax": "%CalculateTax:Tax%",
            "TaxRate": "%CalculateTax:TaxRate%",
            "Total": "%CalculateTax:Total%"
        }
    },
    ```
8. Drag a Response Action after the previous component and give it the following settings:
    
    1. Set its **Element Name** to `Response`.
    2. Set the **Send JSON Path** to `AssembleOutput:Output`.
    3. Set the **Send JSON Node** to `Output`.
9. Go to the Preview tab and click **Edit as JSON**.
10. Paste the following input into the Input Parameters panel:
    
    ```
    {
        "Price": "250",
        "State": "CA"
    }
    ```
11. Click **Execute**. The output data has the following structure:
    
    ```
    {
      "Output": {
        "Price": "250",
        "State": "CA",
        "Tax": 21.65,
        "TaxRate": 8.66,
        "Total": 271.65
      }
    }
    ```
12. Change `Price` and `State` values, click **Execute**, and see how the `Output` values change.