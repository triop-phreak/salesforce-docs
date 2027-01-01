---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0b4ca91421c20f8be823479f3e697300e4d9e468907cdb88d1dd098d7d5fada3
title: Create a Loop Block Example that Concatenates List Items (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_create_a_loop_block_example_that_concatenates_list_items.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_loop_block_example_that_concatenates_list_items.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c4ade58423e5337604d17720f35759e547bf89e437760499d723dd2507de3d1
description: For the managed package runtime, an Integration Procedure concatenates the values of items in a list. In this case, it creates an underscore-separated String of QuoteLineItem Ids.
products:
  - Omnistudio
release: "264"
---
# Create a Loop Block Example that Concatenates List Items (Managed Package)

For the managed package runtime, an Integration Procedure concatenates the values of items in a list. In this case, it creates an underscore-separated String of QuoteLineItem Ids.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

To download a data pack of this example for Omnistudio for Managed Packages, click [here](https://volt.my.salesforce.com/sfc/p/o0000000IKm8/a/3m000000Mh9A/PTVlxAO08wnE8RFLi2L0EqWHcliwZnCfkYpTb3MeMdw).

To watch a video that shows how to create this Integration Procedure, click [here](https://salesforce.vidyard.com/watch/tRakXmYixa53N6euv4Y98q).

The input looks like this:

```
{
  "QuoteLineItems": {
    "Ids": [
      {
        "Id": "0QL3h000000VF04GAG"
      },
      {
        "Id": "0QL3h000000VEvlGAG"
      }
    ]
  }
}
```

The output looks like this:

```
{
  "Output": "0QL3h000000VF04GAG_0QL3h000000VEvlGAG"
}
```

The Integration Procedure has these components:

- A Set Values component before the Loop Block, named InitString
- A Loop Block, named LoopBlock1
- A Set Values component within the Loop Block, named ConcatListItem
- A Set Values component after the Loop Block, named TrimUnderscore
- A Response Action, named ResponseAction1

The Structure panel looks like this:

![The contents of the Structure panel are listed in the preceding text.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/concatlist.png)

To build this Integration Procedure:

1. From the Vlocity Integration Procedures tab, click **New**.
2. Provide a unique **Integration Procedure Name**, a **Type** that can be a category, and a unique **SubType**, then click **Save**. You only have to save this one time.
3. Drag a Set Values component into the Structure panel and give it the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d169076e162">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d169076e168">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e162 ">
                  <p style="margin-bottom:0;">Element Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e168 ">
                  <p style="margin-bottom:0;">Set this value to <code>InitString</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e162 ">
                  <p style="margin-bottom:0;">Element Value Map, Element Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e168 ">
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Add New Value</strong> and assign an <strong class="uicontrol">Element Name</strong> of <code>Blank</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e162 ">
                  <p style="margin-bottom:0;">Element Value Map, Value</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e168 ">
                  <p style="margin-bottom:0;">Leave this property blank.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e162 ">
                  <p style="margin-bottom:0;">Response JSON Path</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e168 ">
                  <p style="margin-bottom:0;">Expand <strong class="uicontrol">Response
                      Transformations</strong> and set this value to <code>Blank</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e162 ">
                  <p style="margin-bottom:0;">Response JSON Node</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e168 ">
                  <p style="margin-bottom:0;">Set this value to <code>ConcatString</code>.</p>
                </td>

              </tr>
            </tbody>
          </table>
    
    This component creates an initially empty top-level JSON node named `ConcatString`. A top-level node isn't tied to a particular step. This allows any step to set its value. It also allows any step to access its value using the same path, regardless of which step set its value.
4. Drag a Loop Block into the Structure panel and give it a **Loop List** value of `QuoteLineItems:Ids`.
5. Drag a Set Values component into the Loop Block and give it the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d169076e314">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d169076e320">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e314 ">
                  <p style="margin-bottom:0;">Element Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e320 ">
                  <p style="margin-bottom:0;">Set this value to <code>ConcatListItem</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e314 ">
                  <p style="margin-bottom:0;">Element Value Map, Element Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e320 ">
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Add New Value</strong> and assign an <strong class="uicontrol">Element Name</strong> of <code>Concat</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e314 ">
                  <p style="margin-bottom:0;">Element Value Map, Value</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e320 ">
                  <p>Assign the following <strong class="uicontrol">Value</strong>:</p>
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>=%ConcatString% + "_" + %QuoteLineItems:Ids:Id%</code></pre>
                  <p style="margin-bottom:0;">This formula concatenates the top-level <code>ConcatString</code> node and the current list value.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e314 ">
                  <p style="margin-bottom:0;">Response JSON Path</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e320 ">
                  <p style="margin-bottom:0;">Expand <strong class="uicontrol">Response
                      Transformations</strong> and set this value to <code>Concat</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e314 ">
                  <p style="margin-bottom:0;">Response JSON Node</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e320 ">
                  <p>Set this value to <code>ConcatString</code>.</p>
                  <p style="margin-bottom:0;">In combination with the <strong class="uicontrol">Value</strong> formula, this adds the current list value to the top-level <code>ConcatString</code> node.</p>
                </td>

              </tr>
            </tbody>
          </table>
6. Drag a Set Values component below the Loop Block and give it the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d169076e470">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d169076e476">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e470 ">
                  <p style="margin-bottom:0;">Element Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e476 ">
                  <p style="margin-bottom:0;">Set this value to <code>TrimUnderscore</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e470 ">
                  <p style="margin-bottom:0;">Element Value Map, Element Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e476 ">
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Add New Value</strong> and assign an <strong class="uicontrol">Element Name</strong> of <code>Trim</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e470 ">
                  <p style="margin-bottom:0;">Element Value Map, Value</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e476 ">
                  <p style="margin-bottom:0;">Assign a Value of <code>=SUBSTRING(ConcatString,1)</code>.</p>
                </td>

              </tr>
            </tbody>
          </table>
7. Drag a Response Action below the last Set Values component and give it the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d169076e568">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d169076e574">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e568 ">
                  <p style="margin-bottom:0;">Send JSON Path</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e574 ">
                  <p style="margin-bottom:0;">Set this value to <code>TrimUnderscore:Trim</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e568 ">
                  <p style="margin-bottom:0;">Send JSON Node</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d169076e574 ">
                  <p style="margin-bottom:0;">Set this value to <code>Output</code>.</p>
                </td>

              </tr>
            </tbody>
          </table>
8. Go to the Preview tab and click **Edit as JSON**.
9. Copy this JSON data and paste it into the Input Parameters panel:
    
    ```
    {
      "QuoteLineItems": {
        "Ids": [
          {
            "Id": "0QL3h000000VF04GAG"
          },
          {
            "Id": "0QL3h000000VEvlGAG"
          }
        ]
      }
    }
    ```
10. Click **Execute**. If you built the Integration Procedure correctly, the output looks something like this:
    
    ```
    {
      "Output": "0QL3h000000VF04GAG_0QL3h000000VEvlGAG"
    }
    ```
    
    To correct a component, click it in the Structure panel and edit its properties.