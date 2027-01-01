---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 22617f508a49886d89a9f980e722e5cd55e729f0cc8c6a72b72e33ba3e925f97
title: Working with Nodes in Visual Insight Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_working_with_nodes_in_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_working_with_nodes_in_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bcebf74b1c67dfae33327a52a3dfdccdd0c75249f59ca0386f6374e1e352cc33
description: Visual Insight Builder uses a low-code, drag-and-drop interface to simplify the creation of streaming, calculated, and real-time insights. Visual components replace complex code, allowing you to develop metrics and expressions, regardless of technical expertise.
products:
  - Data 360
release: "264"
---
# Working with Nodes in Visual Insight Builder

Visual Insight Builder uses a low-code, drag-and-drop interface to simplify the creation of streaming, calculated, and real-time insights. Visual components replace complex code, allowing you to develop metrics and expressions, regardless of technical expertise.

## Supported Nodes for Visual Insight Builder

Nodes are the key components of a workflow, enabling the execution of a series of operations by connecting nodes with different functionalities.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d243515e55">Node</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d243515e58">Function</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d243515e61"><strong>Calculated Insights</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d243515e65"><strong>Streaming Insights</strong></th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d243515e69"><strong>Real Time Insights</strong></th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Node" class="slds-cell-wrap" rowspan="4" style="vertical-align:top;" headers="d243515e55 "><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_using_the_join_node.htm&amp;release=264.0.0&amp;type=5" title="The Join node combines data from multiple sources based on shared values. A column represents a category of information, such as an opportunity source or account name.">Using the Join Node</a></td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Left Join</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">Yes</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Right Join</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">Yes</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Inner</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">Yes</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Full</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">Yes</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Node" class="slds-cell-wrap" rowspan="15" style="vertical-align:top;" headers="d243515e55 "><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_using_the_aggregate_node.htm&amp;release=264.0.0&amp;type=5" title="The aggregate node performs a calculation on a set of values and returns a single value. For example, Average returns the average value of a numerical column. You can use dimensions to roll up the records to a higher granularity. Dimensions, which are typically textual, categorize and describe data by supplying qualitative data points. They are commonly used to filter and segment data based on specific characteristics, such as customer ID, product type, location, or date. Dimensions provide context for measurements, which allows for analysis across different aspects of a dataset.">Using the Aggregate Node</a></td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Count</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">Yes</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Sum</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">Yes</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Average</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Maximum</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Minimum</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>


          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">
              <p style="margin-bottom:0;" dir="ltr">Lead</p>
            </td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Lag</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Rank</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Dense Rank</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Percent Rank</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Approximate Count Distinct</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">First Value</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Last Value</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>

          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Row Number</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">NTile</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Node" class="slds-cell-wrap" rowspan="13" style="vertical-align:top;" headers="d243515e55 "><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_using_the_case_node.htm&amp;release=264.0.0&amp;type=5" title="The case node, similar to the CASE statement in SQL, analyzes data by comparing the attributes of conditions. The WHEN/THEN statements determine the outcome based on whether all or any of the specified conditions are true. If none of the WHEN conditions are met, the ELSE statement provides an alternative action. The Case node statement must be followed by at least one WHEN/THEN pair, which applies a designated function when the associated condition is true.">Using the Case Node</a></td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">equal</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">not</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">is null</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">is not null</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">less than</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">less than or equal to</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">greater than</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">greater than or equal to</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">is empty</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">
              <p style="margin-bottom:0;" dir="ltr">contains</p>
            </td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">does not contain</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">contains regular expression </td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">does not contain regular expression</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Node" class="slds-cell-wrap" rowspan="14" style="vertical-align:top;" headers="d243515e55 "><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_using_the_filter_node.htm&amp;release=264.0.0&amp;type=5" title="The filter node uses the selected operator and value to keep or remove data based on whether any or all of the specified conditions are met.">Using the Filter Node</a></td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">equal</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">Yes</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">not</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">Yes</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">is null</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">Yes</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">is not null</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">Yes</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">less than</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">Yes</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">less than or equal to</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">Yes</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">greater than</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">Yes</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">greater than or equal to</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">Yes</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">is empty</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">Yes</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">contains</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">Yes</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">does not contain</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">Yes</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">contains regular expression </td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">Yes</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">does not contain regular expression</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">Yes</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Relative DateTime</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Node" class="slds-cell-wrap" rowspan="34" style="vertical-align:top;" headers="d243515e55 "><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_using_the_transform_node.htm&amp;release=264.0.0&amp;type=5" title="Use a Transform node to manipulate data based on the transformations added to the node. To manipulate data at multiple stages of a data transform, add a separate Transform node at each stage.">Using the Transform Node</a></td>

            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Absolute Value</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Mod</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Random</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Round</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Regular Expression</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Regular Expression Extract</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">egular Expression Replace</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Null If</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Right Trim</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Left Trim</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Trim</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Substring</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Lowercase</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Uppercase</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">Yes</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Hour</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Day</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Month</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Quarter</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Year</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">CDP Hour</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">CDP Day</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">CDP Month</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">CDP Quarter</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">CDP Year</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Day of Week</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Day of Month</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Day of Year</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Current Date</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Date Addition</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Date Subtraction</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Date Difference</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">Date Truncation</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">To Date</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
          <tr class="">
            <td data-label="Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e58 ">To Timestamp</td>

            <td data-label="Calculated Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e61 ">Yes</td>

            <td data-label="Streaming Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e65 ">No</td>

            <td data-label="Real Time Insights" class="slds-cell-wrap" style="vertical-align:top;" headers="d243515e69 ">No</td>

          </tr>
        </tbody>
      </table>

- **[Using the Join Node](https://help.salesforce.com/s/articleView?id=data.c360_a_using_the_join_node.htm&release=264.0.0&type=5)**  
    The Join node combines data from multiple sources based on shared values. A column represents a category of information, such as an opportunity source or account name.
- **[Using the Aggregate Node](https://help.salesforce.com/s/articleView?id=data.c360_a_using_the_aggregate_node.htm&release=264.0.0&type=5)**  
    The aggregate node performs a calculation on a set of values and returns a single value. For example, Average returns the average value of a numerical column. You can use dimensions to roll up the records to a higher granularity. Dimensions, which are typically textual, categorize and describe data by supplying qualitative data points. They are commonly used to filter and segment data based on specific characteristics, such as customer ID, product type, location, or date. Dimensions provide context for measurements, which allows for analysis across different aspects of a dataset.
- **[Using the Case Node](https://help.salesforce.com/s/articleView?id=data.c360_a_using_the_case_node.htm&release=264.0.0&type=5)**  
    The case node, similar to the CASE statement in SQL, analyzes data by comparing the attributes of conditions. The WHEN/THEN statements determine the outcome based on whether all or any of the specified conditions are true. If none of the WHEN conditions are met, the ELSE statement provides an alternative action. The Case node statement must be followed by at least one WHEN/THEN pair, which applies a designated function when the associated condition is true.
- **[Using the Filter Node](https://help.salesforce.com/s/articleView?id=data.c360_a_using_the_filter_node.htm&release=264.0.0&type=5)**  
    The filter node uses the selected operator and value to keep or remove data based on whether any or all of the specified conditions are met.
- **[Using the Transform Node](https://help.salesforce.com/s/articleView?id=data.c360_a_using_the_transform_node.htm&release=264.0.0&type=5)**  
    Use a Transform node to manipulate data based on the transformations added to the node. To manipulate data at multiple stages of a data transform, add a separate Transform node at each stage.