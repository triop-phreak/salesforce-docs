---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 07944546b66c56a9101a870f76446707592e54790959627f7d980f0c142f1c85
title: Create a Loop Block Example That Adds Values to List Items Using VALUELOOKUP (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_loop_block_example_add_value_to_list_items_valuelookup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_loop_block_example_add_value_to_list_items_valuelookup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 53a8bea903e5d6a0edf1544a2fcc7f9b6fbca7f4dd66e1378a1c196113723d3b
description: For the managed package runtime, an Integration Procedure adds a dynamic value to each item in a list using the VALUELOOKUP function. The values aren't hard-coded in the Integration Procedure. Use this approach if you don't know the set of possible values in the input.
products:
  - Omnistudio
release: "264"
---
# Create a Loop Block Example That Adds Values to List Items Using VALUELOOKUP (Managed Package)

For the managed package runtime, an Integration Procedure adds a dynamic value to each item in a list using the VALUELOOKUP function. The values aren't hard-coded in the Integration Procedure. Use this approach if you don't know the set of possible values in the input.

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
- A Set Values component after the Loop Block, named SetValues2
- A Response Action, named ResponseAction1

The Structure panel looks like this:

![The contents of the Structure panel are listed in the preceding text.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/ip_value_to_list_item_valuelookup.png)

To build this Integration Procedure:

1. From the Omnistudio Integration Procedures tab, click **New**.
2. Provide a unique **Integration Procedure Name**, a **Type** that can be a category, and a unique **SubType**, then click **Save**. You only have to save this one time.
3. Drag a Loop Block into the Structure panel and give it the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:23.124608360934566%">
              <col style="width:76.87539163906544%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35742e159">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35742e165">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e159 ">
                  <p style="margin-bottom:0;">Loop List</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e165 ">
                  <p style="margin-bottom:0;">Set this value to <code>productAttributes:records</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e159 ">
                  <p style="margin-bottom:0;">Additional Loop Output</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e165 ">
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
              <col style="width:12.372475321135019%">
              <col style="width:87.62752467886497%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35742e241">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35742e247">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e241 ">
                  <p style="margin-bottom:0;">Element Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e247 ">
                  <p style="margin-bottom:0;">Name this element <code>GetValueForListItem</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e241 ">
                  <p style="margin-bottom:0;">Element Value Map, Element Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e247 ">
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Add New Value</strong> and assign an
                    <strong class="uicontrol">Element Name</strong> of <code>LabelValue</code>.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e241 ">
                  <p style="margin-bottom:0;">Element Value Map, Value</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e247 ">
                  <p>Assign the following <strong class="uicontrol">Value</strong>:</p>
                  <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>=VALUELOOKUP(Labels, productAttributes:records:record:label)</code></pre>
                  <p style="margin-bottom:0;">This formula: Looks under <code>Labels</code> for the node with the name specified in the
                    <code>label</code> value of the current
                    list item, then returns the value of that node.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e241 ">
                  <p style="margin-bottom:0;">Response JSON Path</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e247 ">
                  <p style="margin-bottom:0;">Expand <strong class="uicontrol">Response Transformations</strong> and set this
                    value to <code>LabelValue</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e241 ">
                  <p style="margin-bottom:0;">Response JSON Node</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e247 ">
                  <p style="margin-bottom:0;">Set this value to <code>productAttributes:records:record:uservalue</code>.</p>
                </td>

              </tr>
            </tbody>
          </table>
5. Drag a Set Values component below the Loop Block and give it the following settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:23.956726793178213%">
              <col style="width:76.04327320682178%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35742e392">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35742e398">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e392 ">
                  <p style="margin-bottom:0;">Element Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e398 ">
                  <p style="margin-bottom:0;">Name this element <code>AssembleOutput</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e392 ">
                  <p style="margin-bottom:0;">Element Value Map, Element Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e398 ">
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Add New Value</strong> and assign an
                    <strong class="uicontrol">Element Name</strong> of <code>productAttributes</code>.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e392 ">
                  <p style="margin-bottom:0;">Element Value Map, Value</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e398 ">
                  <p style="margin-bottom:0;">Assign a <strong class="uicontrol">Value</strong> of <code>%LoopBlock1:productAttributes%</code>.</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e392 ">
                  <p style="margin-bottom:0;">Element Value Map, Element Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e398 ">
                  <p style="margin-bottom:0;">Click <strong class="uicontrol">Add New Value</strong> again and assign an
                    <strong class="uicontrol">Element Name</strong> of <code>Labels</code>.
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e392 ">
                  <p style="margin-bottom:0;">Element Value Map, Value</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d35742e398 ">
                  <p style="margin-bottom:0;">Assign a <strong class="uicontrol">Value</strong> of <code>%Labels%</code>.</p>
                </td>

              </tr>
            </tbody>
          </table>
6. Drag a Response Action below the last Set Values component and set its **Send JSON Path** property to `AssembleOutput`.
7. Go to the Preview tab and click **Edit as JSON**.
8. Copy this JSON data and paste it into the Input Parameters panel:
    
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
9. Click **Execute**. If you built the Integration Procedure correctly, the output looks something like this:
    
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