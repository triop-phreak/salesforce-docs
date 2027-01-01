---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2446e93046827dca5ef72bfc325baf5996e9282d8587fe232fb7c1160b270363
title: List Action for Integration Procedures
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_list_action_for_integration_procedures_53568.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_list_action_for_integration_procedures_53568.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bfbae3eb8501aa2b861c378346b7c823d6ce50cfb062412fe7cf3e57775d1793
description: The List Action merges multiple lists by matching values of specified list item JSON nodes. A basic merge matches node names exactly. An advanced merge matches nodes that have different names or reside at different levels in the incoming lists.
products:
  - Omnistudio
release: "264"
---
# List Action for Integration Procedures

The List Action merges multiple lists by matching values of specified list item JSON nodes. A basic merge matches node names exactly. An advanced merge matches nodes that have different names or reside at different levels in the incoming lists.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/images/icon_tip.png)

Tip

The inputs to a List Action must each be in list format even if the list contains only one item. Omnistudio Data Mapper Extracts that return a list with one item often convert it to a single object. To convert a single object back into a list, you can use the first example in [Omnistudio Data Mapper Transform Examples](https://help.salesforce.com/s/articleView?id=xcloud.os_dataraptor_transform_examples_46793.htm&release=264.0.0&type=5 "Data Mapper Transform examples demonstrate how to convert a single item into a list with one item and how to convert a list of objects to a list of values.").

For more list processing options, see [Transforming Lists with Data Mappers](https://help.salesforce.com/s/articleView?id=xcloud.os_list_input_for_dataraptors_47431.htm&release=264.0.0&type=5 "Data Mappers can perform list transformations. For mapping input to output, Data Mappers require a list input in which every value is paired with a key.") and the AVG, FILTER, IF, LIST, LISTMERGE, LISTMERGEPRIMARY, LISTSIZE, MAX, MIN, SORTBY, and SUM functions in the [Supported Data Mapper and Integration Procedure Functions](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_data_mapper_and_integration_procedure_functions.htm&release=264.0.0&type=5 "Use functions to evaluate and manipulate data in formulas for Omnistudio Data Mappers and Integration Procedures. For example, functions can perform conditional operations that take different actions depending on the values you pass them. They can invoke queries and other functions, and they can operate on numbers, dates and times, strings, lists and arrays, and JSON objects.").

To match nodes that have different names or reside at different levels in the incoming lists, click **Advanced Merge** and specify settings for the nodes to be matched, as follows:

- **List Key**: Enter the name of the JSON list node where the node to be matched resides.
- **Matching Path**: Enter the path within the list to the node to be matched.
- **Matching Group**: Specify the same number for all nodes you want to match.

For example, this figure shows how to match first and last names from two incoming lists in which the nodes have different names.

![In the DrExtractAddresses:contact list, the path is firstName in Matching Group 1. In the DrExtractBirthdates:contact list, the path is FN in Matching Group 1. In the DrExtractAddresses:contact list, the path is lastName in Matching Group 2. In the DrExtractBirthdates:contact list, the path is LN in Matching Group 2.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/advancedmerge.png)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90474e110">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d90474e116">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e110 "><a name="os_list_action_for_integration_procedures_53568__ul_kbf_wc1_hcc"><!-- --></a>
            <ul id="os_list_action_for_integration_procedures_53568__ul_kbf_wc1_hcc">
              <li>Merge Order</li>

              <li>Merge Lists Order (If you're using the designer on a managed
                package)</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e116 ">
            <p style="margin-bottom:0;">Specifies the order in which lists are merged. If a list contains a value
              for a key that was populated by an earlier list, the later entry overwrites
              the earlier one.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e110 ">
            <p style="margin-bottom:0;">Merge Fields</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e116 ">
            <p>The name of the JSON nodes that must match for entries to be merged. To
              specify nodes below the top level of the JSON structure, use colon-delimited
              paths. By default, the nodes in both lists are assumed to have identical
              names and reside at the same level. If you don’t specify merge fields, the
              lists are merged into a single list but nodes with matching keys aren’t
              merged. To match a value that resides in a JSON list, append <code>|index</code> to its path. For example, to match
              <code>value1</code> in the <code>list2</code> list, specify <code>list1:node1:node2:list2|1</code> as the merge
              field.
            </p>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
                "list1": {
                "node1": {
                "node2": {
                "list2": [
                "value1",
                "value2"
                ]
                }
                }
                }
                }</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e110 ">
            <p style="margin-bottom:0;">Advanced Merge</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e116 ">
            <p style="margin-bottom:0;">Matches nodes that have different names or reside at different levels in the
              incoming lists. See <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_list_action_for_integration_procedures_53568.htm&amp;release=264.0.0&amp;type=5" title="The List Action merges multiple lists by matching values of specified list item JSON nodes. A basic merge matches node names exactly. An advanced merge matches nodes that have different names or reside at different levels in the incoming lists.">List Action for Integration Procedures</a>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e110 "><a name="os_list_action_for_integration_procedures_53568__ul_vc2_bd1_hcc"><!-- --></a>
            <ul id="os_list_action_for_integration_procedures_53568__ul_vc2_bd1_hcc">
              <li>Include NULL as a valid matching value for merging</li>

              <li>NULL is a Valid Matching Value when Merging (If you're using the
                designer on a managed package)</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e116 ">
            <p style="margin-bottom:0;">When merge fields are all null, specifies whether to treat them as
              matching.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e110 "><a name="os_list_action_for_integration_procedures_53568__ul_x5k_kd1_hcc"><!-- --></a>
            <ul id="os_list_action_for_integration_procedures_53568__ul_x5k_kd1_hcc">
              <li>Don’t merge nodes from the same list</li>

              <li>Prevent Intra List Merge (If you're using the designer on a managed
                package)</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e116 ">
            <p>Specifies whether to merge entries within a list if there are duplicate
              entries in the list. In this example, <code>List1</code> has fields with the same data <code>["Node2": "value2"]</code>. To merge <code>List1</code> and <code>List2</code> with the
              Merge Fields set to <code>Node2</code>, select
              <strong class="uicontrol">Prevent Intra List Merge</strong> so that <code>List1</code> entries aren’t merged.
            </p>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
                "List1": [
                {
                "Node1": "value1",
                <strong>"Node2": "value2"</strong>,
                "Node3": "value3",
                "Node8": "Value8"
                },
                {
                "Node1": "value11",
                <strong>"Node2": "value2"</strong>,
                "Node3": "value13"
                }
                ]
                }</code></pre>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>{
                "List2": [
                {
                <strong>"Node2": "value2"</strong>,
                "Node4": "value4",
                "Node5": "value5"
                },
                {
                "Node2": "value3",
                "Node4": "value4",
                "Node5": "value5"
                }
                ]
                }</code></pre>
            <p>Merged list output when Prevent Intra List Merge isn’t selected:</p>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>[
                {
                "Node5": "value5",
                "Node4": "value4",
                "Node8": "Value8",
                "Node3": "value13",
                "Node2": "value2",
                "Node1": "value11"
                },
                {
                "Node5": "value5",
                "Node4": "value4",
                "Node8": "Value8",
                "Node3": "value13",
                "Node2": "value2",
                "Node1": "value11"
                }
                ]</code></pre>
            <p>Merged list output when Prevent Intra List Merge is selected:</p>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>[
                {
                "Node5": "value5",
                "Node4": "value4",
                "Node8": "Value8",
                "Node3": "value3",
                "Node2": "value2",
                "Node1": "value1"
                },
                {
                "Node5": "value5",
                "Node4": "value4",
                "Node3": "value13",
                "Node2": "value2",
                "Node1": "value11"
                }
                ]</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e110 "><a name="os_list_action_for_integration_procedures_53568__ul_ydd_rd1_hcc"><!-- --></a>
            <ul id="os_list_action_for_integration_procedures_53568__ul_ydd_rd1_hcc">
              <li>Specify keys to be retained in the output</li>

              <li>Has Primary (If you're using the designer on a managed package)</li>

            </ul>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e116 ">
            <p style="margin-bottom:0;">Specifies an allowlist of keys to be retained in the output.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e110 ">
            <p style="margin-bottom:0;">Primary List Key</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e116 ">
            <p style="margin-bottom:0;">(Optional) Allows the list of entries to be retained after the merge is
              performed. If you specify a primary list, only entries from that list are
              retained in the output.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e110 ">
            <p style="margin-bottom:0;">Filter List Formula</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e116 ">
            <p style="margin-bottom:0;">Specifies a formula that is run on each node of the list to determine if it
              remains in the list. If FormulaResult returns TRUE after evaluating a node,
              the node is retained; otherwise the node is removed. For example, you can
              specify <code>nodename != ""</code> to remove null
              values from a list.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e110 ">
            <p style="margin-bottom:0;">Dynamic Output Fields</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e116 ">
            <p style="margin-bottom:0;">By default, all nodes are returned. To return a specified subset of the
              result nodes, add a node to the input JSON and set its value to a
              comma-separated list of the desired node names. Don’t use spaces in this
              list. Set this property to the name of the node containing this list of node
              names.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e110 ">
            <p style="margin-bottom:0;">Sort By</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e116 ">
            <p style="margin-bottom:0;">Specifies one or more keys on which the output list is sorted.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e110 ">
            <p style="margin-bottom:0;">Update Field Value</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d90474e116 ">
            <p>Assigns a value or specify a formula that can evaluate and conditionally
              replace values in the output list. To specify a formula, precede the
              expression with "=". For example, to replace blank first or last names with
              "None Specified," add the entries shown in this figure.</p>
            <div><img style="width:400px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio-264-0-0-production-enus/19b02ae2-166b-432e-8941-f373914b4826/omnistudio/images/updatefieldvalue.png" alt="Update Field Value, FirstName"></div>
            <p style="margin-bottom:0;">For more information, see <a href="https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_data_mapper_and_integration_procedure_functions.htm&amp;release=264.0.0&amp;type=5" title="Use functions to evaluate and manipulate data in formulas for Omnistudio Data Mappers and Integration Procedures. For example, functions can perform conditional operations that take different actions depending on the values you pass them. They can invoke queries and other functions, and they can operate on numbers, dates and times, strings, lists and arrays, and JSON objects.">Supported Data Mapper and Integration Procedure Functions</a>.</p>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Work with Data and Lists](https://help.salesforce.com/s/articleView?id=xcloud.os_ips_work_with_data_and_lists.htm&release=264.0.0&type=5 "Use Integration Procedures to read, write, and transform complex, hierarchical data from Salesforce objects and other sources. Use actions to work with data, and blocks to process it.")
- [Create a List Merge Example with Dynamic Output Fields](https://help.salesforce.com/s/articleView?id=xcloud.os_create_a_list_merge_example_with_dynamic_output_fields_53990.htm&release=264.0.0&type=5 "The final Integration Procedure is a modified version of the previous example. It uses Dynamic Output Fields to eliminate the duplicate FN and LN JSON nodes from the output.")