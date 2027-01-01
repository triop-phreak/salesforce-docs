---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa916eebebed4a827d9b2cbbf5e30f537e3734f72f85dde051759ea4785f3d69
title: List Merge Action Properties for Integration Procedures (Managed Package)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/os_list_merge_action_properties_for_integration_procedures.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.os_list_merge_action_properties_for_integration_procedures.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f02459068ecd8e2321c9ceb8fc4c252d9aabcce1bf772e0a4cc50d4d78d316b4
description: For the managed package runtime, these properties are unique to or function in a unique manner in List Merge Actions. The List Merge Action merges multiple lists by matching values of specified list item JSON nodes.
products:
  - Omnistudio
release: "264"
---
# List Merge Action Properties for Integration Procedures (Managed Package)

For the managed package runtime, these properties are unique to or function in a unique manner in List Merge Actions. The List Merge Action merges multiple lists by matching values of specified list item JSON nodes.

![Managed Package app icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/resources-global/_corporate/images/managedpackageicon.png) This information is for Omnistudio for Managed Packages. For Omnistudio on standard runtime, see [Omnistudio Help](https://help.salesforce.com/s/articleView?id=xcloud.os_omnistudio_standard.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134582e52">
            <p style="margin-bottom:0;">Property</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d134582e58">
            <p style="margin-bottom:0;">Description</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134582e52 ">
            <p style="margin-bottom:0;">Merge Lists Order</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134582e58 ">
            <p style="margin-bottom:0;">Specifies the order in which lists are merged. If a list contains a value
              for a key that was populated by an earlier list, the later entry overwrites
              the earlier one.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134582e52 ">
            <p style="margin-bottom:0;">Merge Fields</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134582e58 ">
            <p>The name of the JSON nodes that must match for entries to be merged. To
              specify nodes below the top level of the JSON structure, use colon-delimited
              paths. By default, the nodes in both lists are assumed to have identical
              names and reside at the same level. If you do not specify merge fields, the
              lists are merged into a single list but nodes with matching keys are not
              merged. To match a value that resides in a JSON list, append <code>|index</code> to its path. For example, to match
              <code>value1</code> in the <code>list2</code> list below, specify <code>list1:node1:node2:list2|1</code> as the merge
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
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134582e52 ">
            <p style="margin-bottom:0;">Advanced Merge</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134582e58 ">
            <p style="margin-bottom:0;">Matches nodes that have different names and/or reside at different levels in
              the incoming lists. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134582e52 ">
            <p style="margin-bottom:0;">NULL is a Valid Matching Value when Merging</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134582e58 ">
            <p style="margin-bottom:0;">When merge fields are all null, specifies whether to treat them as
              matching.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134582e52 ">
            <p style="margin-bottom:0;">Has Primary</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134582e58 ">
            <p style="margin-bottom:0;">Lets you specify an allowlist of keys to be retained in the output.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134582e52 ">
            <p style="margin-bottom:0;">Primary List Key</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134582e58 ">
            <p style="margin-bottom:0;">(Optional) Allows the list of entries to be retained after the merge is
              performed. If you specify a primary list, only entries from that list are
              retained in the output.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134582e52 ">
            <p style="margin-bottom:0;">Filter List Formula</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134582e58 ">
            <p style="margin-bottom:0;">Specifies a formula that is run on each node of the list to determine if it
              remains in the list. If FormulaResult returns TRUE after evaluating a node,
              the node is retained; otherwise the node is removed. For example, you can
              specify <code>nodename != ""</code> to remove null
              values from a list.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134582e52 ">
            <p style="margin-bottom:0;">Dynamic Output Fields</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134582e58 ">
            <p style="margin-bottom:0;">By default, all nodes are returned. To return a specified subset of the
              result nodes, add a node to the input JSON and set its value to a
              comma-separated list of the desired node names. Do not use spaces in this
              list. Set this property to the name of the node containing this list of node
              names.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134582e52 ">
            <p style="margin-bottom:0;">Sort By</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134582e58 ">
            <p style="margin-bottom:0;">Specifies one or more keys on which the output list is sorted.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Property" class="slds-cell-wrap" style="vertical-align:top;" headers="d134582e52 ">
            <p style="margin-bottom:0;">Update Field Value</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d134582e58 ">
            <p>Enables you to assign a value or specify a formula that can evaluate and
              conditionally replace values in the output list. To specify a formula,
              precede the expression with "=". For example, to replace blank first or last
              names with "None Specified," add the entries shown in the following
              figure.</p>
            <div><img style="width:200px;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-omnistudio_for_managed_packages-264-0-0-production-enus/ffa76712-bb2b-4479-91ff-17eda0b31e52/omnistudio_for_managed_packages/images/updatefieldvalue.png" alt="Under Update Field Value, FirstName is set to =If(ISBLANK(FirstName), &quot;None Specified&quot;, FirstName), and LastName is set to =If(ISBLANK(LastName), &quot;None Specified&quot;, LastName)."></div>
          </td>

        </tr>
      </tbody>
    </table>