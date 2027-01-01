---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6ba3630455032135841d006fa84a87bf1636df48ec544402899842ae9e85206c
title: Create a Loop Block Example That Adds Values to List Items Using Conditions (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_loop_block_example_add_value_to_list_items_conditions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_loop_block_example_add_value_to_list_items_conditions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 11bd55e19dfac7e7a61609d34116f355de712ec5de9d93bd2ef0467f2d20660f
description: For the managed package runtime, an Integration Procedure adds a dynamic value to each item in a list using conditions. Although dynamic in the list, the values are hard-coded in the Integration Procedure. Use this approach if you know or care about a specific set of possible values.
products:
  - Omnistudio
release: "264"
---
# Create a Loop Block Example That Adds Values to List Items Using Conditions (Managed Package)

For the managed package runtime, an Integration Procedure adds a dynamic value to each item in a list using conditions. Although dynamic in the list, the values are hard-coded in the Integration Procedure. Use this approach if you know or care about a specific set of possible values.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

The input looks like this, with `uservalue` values initially set to `null`. The `uservalue` nodes don't have to be included in the input, but it's easier to compare input to output if they are.

```
{
  "Labels": {
    "OfferType": "Remediation",
    "BillingCycle": "Immediate"
  },
  "productAttributes": {
    "records": [
      {
        "record": {
          "uservalue": null,
          "label": "BillingCycle"
        }
      },
      {
        "record": {
          "uservalue": null,
          "label": "OfferType"
        }
      }
    ]
  }
}
```

The output looks like this, with `uservalue` values set according to the `label` value in each list item.

```
{
  "Labels": {
    "OfferType": "Remediation",
    "BillingCycle": "Immediate"
  },
  "productAttributes": {
    "records": [
      {
        "record": {
          "uservalue": "Immediate",
          "label": "BillingCycle"
        }
      },
      {
        "record": {
          "uservalue": "Remediation",
          "label": "OfferType"
        }
      }
    ]
  }
}
```

The Integration Procedure has these components:

- A Loop Block, named LoopBlock1
- A Set Values component within the Loop Block, named SetValues1
- A second Set Values component within the Loop Block, named SetValues3
- A Set Values component after the Loop Block, named SetValues2
- A Response Action, named ResponseAction1

The Structure panel looks like this:

![The contents of the Structure panel are listed in the preceding text.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/ip_value_to_list_item_conditions.png)

To build this Integration Procedure:

1. From the Omnistudio Integration Procedures tab, click **New**.
2. Provide a unique **Integration Procedure Name**, a **Type** that can be a category, and a unique **SubType**, then click **Save**. You only have to save this one time.
3. Drag a Loop Block into the Structure panel and give it the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d171488e163">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d171488e169">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e163 ">
                  <p style="margin-bottom:0;">Loop List</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e169 ">
                  <p style="margin-bottom:0;">Set this value to <code>productAttributes:records</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e163 ">
                  <p style="margin-bottom:0;">Additional Loop Output</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e169 ">
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Add Key/Value Pair</strong>. Set the key to
                    <code>productAttributes</code> and the
                    value to <code>%productAttributes%</code>.
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
4. Drag a Set Values component into the Loop Block and give it the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d171488e243">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d171488e249">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e243 ">
                  <p style="margin-bottom:0;">Element Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e249 ">
                  <p style="margin-bottom:0;">Name this element <code>IfOfferType</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e243 ">
                  <p style="margin-bottom:0;">Element Value Map, Element Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e249 ">
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Add New Value</strong>
                    and assign an <strong class="uicontrol">Element Name</strong> of <code>LabelValue</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e243 ">
                  <p style="margin-bottom:0;">Element Value Map, Value</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e249 ">
                  <p style="margin-bottom:0;">Assign a <strong class="uicontrol">Value</strong> of
                    <code>=%Labels:OfferType%</code>.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e243 ">
                  <p style="margin-bottom:0;">Response JSON Path</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e249 ">
                  <p style="margin-bottom:0;">Expand <strong class="uicontrol">Response
                      Transformations</strong> and set this value to <code>LabelValue</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e243 ">
                  <p style="margin-bottom:0;">Response JSON Node</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e249 ">
                  <p style="margin-bottom:0;">Set this value to <code>productAttributes:records:record:uservalue</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e243 ">
                  <p style="margin-bottom:0;">Execution Conditional Formula</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e249 ">
                  <p style="margin-bottom:0;">Set this value to <code>productAttributes:records:record:label ==
                                 "OfferType"</code>.</p>
                </td>

              </tr>
            </tbody>
          </table>
5. Drag a second Set Values component into the Loop Block and give it the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d171488e402">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d171488e408">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e402 ">
                  <p style="margin-bottom:0;">Element Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e408 ">
                  <p style="margin-bottom:0;">Name this element <code>IfBillingCycle</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e402 ">
                  <p style="margin-bottom:0;">Element Value Map, Element Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e408 ">
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Add New Value</strong> and assign an
                    <strong class="uicontrol">Element Name</strong> of <code>LabelValue2</code>.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e402 ">
                  <p style="margin-bottom:0;">Element Value Map, Value</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e408 ">
                  <p style="margin-bottom:0;">Assign a <strong class="uicontrol">Value</strong> of <code>=%Labels:BillingCycle%</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e402 ">
                  <p style="margin-bottom:0;">Response JSON Path</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e408 ">
                  <p style="margin-bottom:0;">Expand <strong class="uicontrol">Response Transformations</strong> and set this
                    value to <code>LabelValue2</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e402 ">
                  <p style="margin-bottom:0;">Response JSON Node</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e408 ">
                  <p style="margin-bottom:0;">Set this value to <code>productAttributes:records:record:uservalue</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e402 ">
                  <p style="margin-bottom:0;">Execution Conditional Formula</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e408 ">
                  <p style="margin-bottom:0;">Set this value to <code>productAttributes:records:record:label ==
                                    "BillingCycle"</code>.</p>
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
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d171488e562">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d171488e568">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e562 ">
                  <p style="margin-bottom:0;">Element Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e568 ">
                  <p style="margin-bottom:0;">Name this element <code>AssembleOutput</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e562 ">
                  <p style="margin-bottom:0;">Element Value Map, Element Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e568 ">
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Add New Value</strong>
                    and assign an <strong class="uicontrol">Element Name</strong> of <code>productAttributes</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e562 ">
                  <p style="margin-bottom:0;">Element Value Map, Value</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e568 ">
                  <p style="margin-bottom:0;">Assign a <strong class="uicontrol">Value</strong> of
                    <code>%LoopBlock1:productAttributes%</code>.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e562 ">
                  <p style="margin-bottom:0;">Element Value Map, Element Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e568 ">
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Add New Value</strong> again and assign an
                    <strong class="uicontrol">Element Name</strong> of <code>Labels</code>.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e562 ">
                  <p style="margin-bottom:0;">Element Value Map, Value</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d171488e568 ">
                  <p style="margin-bottom:0;">Assign a <strong class="uicontrol">Value</strong> of <code>%Labels%</code>.</p>
                </td>

              </tr>
            </tbody>
          </table>
7. Drag a Response Action below the last Set Values component and set its **Send JSON Path** property to `AssembleOutput`.
8. Go to the Preview tab and click **Edit as JSON**.
9. Copy this JSON data and paste it into the Input Parameters panel:
    
    ```
    {
      "Labels": {
        "OfferType": "Remediation",
        "BillingCycle": "Immediate"
      },
      "productAttributes": {
        "records": [
          {
            "record": {
              "uservalue": null,
              "label": "BillingCycle"
            }
          },
          {
            "record": {
              "uservalue": null,
              "label": "OfferType"
            }
          }
        ]
      }
    }
    ```
10. Click **Execute**. If you built the Integration Procedure correctly, the output looks something like this:
    
    ```
    {
      "Labels": {
        "OfferType": "Remediation",
        "BillingCycle": "Immediate"
      },
      "productAttributes": {
        "records": [
          {
            "record": {
              "uservalue": "Immediate",
              "label": "BillingCycle"
            }
          },
          {
            "record": {
              "uservalue": "Remediation",
              "label": "OfferType"
            }
          }
        ]
      }
    }
    ```
    
    To correct a component, click it in the Structure panel and edit its properties.