---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 42a91c677b36a4210b704e5493249163e05774ebd1f0f9722530cbc019e67041
title: Add Values to List Items by Using VALUELOOKUP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_loop_block_example_add_value_to_list_items_valuelookup_std.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_loop_block_example_add_value_to_list_items_valuelookup_std.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cf24ab5da27e352e8b0b752eef1b3fe272ad3823a7badf83cb43593f399c5f40
description: In this example, an Integration Procedure adds a dynamic value to each item in a list using the VALUELOOKUP function. The values aren't hard-coded in the Integration Procedure. Use this approach if you don't know the set of possible values in the input.
products:
  - Omnistudio
release: "264"
---
# Add Values to List Items by Using VALUELOOKUP

In this example, an Integration Procedure adds a dynamic value to each item in a list using the VALUELOOKUP function. The values aren't hard-coded in the Integration Procedure. Use this approach if you don't know the set of possible values in the input.

Here's some sample input, with `uservalue` values initially set to `null`. The `uservalue` nodes don't have to be included in the input, but it's easier to compare input to output if they are.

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

The `LabelValue` formula in the Loop Block's Set Values component looks under `Labels` for the node with the name specified in the `label` value of the current list item, then returns the value of that node.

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

Here's a list of the components and their configurations.

- A Loop Block named LoopBlock1, configured with these settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:100%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83146e78">&nbsp;</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d83146e78 ">
                  <p style="margin-bottom:0;">Property</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d83146e78 ">
                  <p style="margin-bottom:0;">Loop List</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d83146e78 ">
                  <p style="margin-bottom:0;">Additional Loop Output</p>
                </td>

              </tr>
            </tbody>
          </table>
- A Set Values component within the Loop Block, configured with these settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:17.17391304347826%">
              <col style="width:82.82608695652173%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83146e132">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83146e138">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d83146e132 ">
                  <p style="margin-bottom:0;">Element Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d83146e138 ">
                  <p style="margin-bottom:0;">
                    <code>GetValueForListItem</code>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d83146e132 ">
                  <p style="margin-bottom:0;">Element Value Map</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d83146e138 "><a name="os_loop_block_example_add_value_to_list_items_valuelookup_std__map"><!-- --></a>
                  <ul id="os_loop_block_example_add_value_to_list_items_valuelookup_std__map">
                    <li>Element Name: <code>LabelValue</code>
                    </li>

                    <li>Value:
                      <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="os_loop_block_example_add_value_to_list_items_valuelookup_std__codeblock_qyt_4kj_gcc"><a name="os_loop_block_example_add_value_to_list_items_valuelookup_std__codeblock_qyt_4kj_gcc"><!-- --></a><code>=VALUELOOKUP(Labels, productAttributes:records:record:label)</code></pre>
                    </li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d83146e132 ">
                  <p style="margin-bottom:0;">Response JSON Path</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d83146e138 ">
                  <p style="margin-bottom:0;">
                    <code>LabelValue</code>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d83146e132 ">
                  <p style="margin-bottom:0;">Response JSON Node</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d83146e138 ">
                  <p style="margin-bottom:0;">
                    <code>productAttributes:records:record:uservalue</code>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>
- A Set Values component after the Loop Block, configured with these settings:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:22.608695652173914%">
              <col style="width:77.39130434782608%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83146e249">
                  <p style="margin-bottom:0;">Property</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d83146e255">
                  <p style="margin-bottom:0;">Description</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d83146e249 ">
                  <p style="margin-bottom:0;">Element Name</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d83146e255 ">
                  <p style="margin-bottom:0;">
                    <code>AssembleOutput</code>
                  </p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d83146e249 ">
                  <p style="margin-bottom:0;">Element Value Map</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d83146e255 "><a name="os_loop_block_example_add_value_to_list_items_valuelookup_std__ul_lk5_djj_gcc"><!-- --></a>
                  <ul id="os_loop_block_example_add_value_to_list_items_valuelookup_std__ul_lk5_djj_gcc">
                    <li>Element Name: <code>productAttributes</code>
                    </li>

                    <li>Value: <code>%LoopBlock1:productAttributes%</code></li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d83146e249 ">
                  <p style="margin-bottom:0;">Element Value Map</p>
                </td>

                <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d83146e255 "><a name="os_loop_block_example_add_value_to_list_items_valuelookup_std__ul_qj3_2lj_gcc"><!-- --></a>
                  <ul id="os_loop_block_example_add_value_to_list_items_valuelookup_std__ul_qj3_2lj_gcc">
                    <li>Element Name: <code>Labels</code>
                    </li>

                    <li>Value: <code>%Labels%</code></li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
- A Response Action below the last Set Values component, with its **Send JSON Path** property set to `AssembleOutput`.