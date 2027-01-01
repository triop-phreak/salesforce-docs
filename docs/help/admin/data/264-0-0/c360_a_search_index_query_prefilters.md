---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8a2d29ebfa8e4b1212c7657c45eb1fc0febfc6fabf61005e3427c8edb428817
title: Vector Search Query Expressions and Pre-Filtering
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_search_index_query_prefilters.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_query_prefilters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 222dd617886ad671a8a5627524298058e5bb11a28b1896cd16c70624abb3e450
description: Enhance your vector search queries with pre-filtering fields. Use logical operators and manage case sensitivity for field names and values to ensure precise data retrieval.
products:
  - Data 360
release: "264"
---
# Vector Search Query Expressions and Pre-Filtering

Enhance your vector search queries with pre-filtering fields. Use logical operators and manage case sensitivity for field names and values to ensure precise data retrieval.

## Supported Operators

Use logical operators to test the values in each pre-filtering field. To learn more, see [Supported Operators](https://help.salesforce.com/s/articleView?id=data.c360_a_search_index_reference.htm&release=264.0.0&type=5).

## Filter Expressions in Vector Search

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:24.509803921568626%">
          <col style="width:50.98039215686274%">
          <col style="width:24.509803921568626%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166452e56"> Expressions Types</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166452e59">Examples</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d166452e62">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Expressions Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e56 ">Expressions with NOT, IN, AND, OR operators</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e59 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="c360_a_search_index_query_prefilters__codeblock_rmk_3t4_sdc"><a name="c360_a_search_index_query_prefilters__codeblock_rmk_3t4_sdc"><!-- --></a><code>strField1 != 'v1' and
strField2 = 'v2' and
(strField3 = 'v3' or
strField4 not in ('a', 'b', 'c') or
strField5 in ('a', 'b', 'c')
) and
strField6='v6'
</code></pre>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e62 ">You can combine individual filters using the logical <code>and</code> and
              <code>or</code> operators.
            </td>

          </tr>
          <tr class="">
            <td data-label="Expressions Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e56 ">Simple pre-filter expression in a SQL expression</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e59 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="c360_a_search_index_query_prefilters__codeblock_smk_3t4_sdc"><a name="c360_a_search_index_query_prefilters__codeblock_smk_3t4_sdc"><!-- --></a><code>select * from 
        vector_search(
            TABLE('some_VDMO'),
            'some_search_text',
            'RecordId__c=''1c1c533c-1bc0-40cb-8bd8-f4b6e6e101b7''',
            10)
        )</code></pre>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e62 ">When the pre-filter condition is part of the SQL expression the quotes in the
              filter expression have to be escaped by doubling them.</td>

          </tr>
          <tr class="">
            <td data-label="Expressions Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e56 ">Complex pre-filter expression in a SQL expression</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e59 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="c360_a_search_index_query_prefilters__codeblock_tmk_3t4_sdc"><a name="c360_a_search_index_query_prefilters__codeblock_tmk_3t4_sdc"><!-- --></a><code>select * from
        vector_search(
            TABLE('some_VDMO'),
            'some_search_text',
            'strField1 != ''v1'' and
            strField2 = ''v2'' and
            (strField3 = ''v3'' or
            strField4 not in (''a'', ''b'', ''c'') or
            strField5 in (''a'', ''b'', ''c'')) and
            strField6=''v6''', 10)</code></pre>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e62 ">When the pre-filter condition is part of the SQL expression the quotes in the
              filter expression have to be escaped by doubling them.</td>

          </tr>
          <tr class="">
            <td data-label="Expressions Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e56 ">Pre-filtering on a field which is of date/datetime data type with standard (Z)
              offset.</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e59 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="c360_a_search_index_query_prefilters__codeblock_umk_3t4_sdc"><a name="c360_a_search_index_query_prefilters__codeblock_umk_3t4_sdc"><!-- --></a><code>select * from
        vector_search(
            TABLE('some_VDMO'),
            'some_search_text',
            'DateTimeTypeWithTimezone=''2024-05-08T15:28:07.000Z''',
            10)</code></pre>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e62 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Expressions Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e56 ">Pre-filtering on a field which is of date/datetime data type with custom
              offset.</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e59 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="c360_a_search_index_query_prefilters__codeblock_vmk_3t4_sdc"><a name="c360_a_search_index_query_prefilters__codeblock_vmk_3t4_sdc"><!-- --></a><code>select * from (
        vector_search(
            TABLE('some_VDMO'),
            'some_search_text',
            'DateTimeTypeWithTimezone=''2024-05-08T15:28:07.000-08:30''',
            10)</code></pre>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e62 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Expressions Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e56 ">Pre-filtering on a field with date only.</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e59 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x" id="c360_a_search_index_query_prefilters__codeblock_wmk_3t4_sdc"><a name="c360_a_search_index_query_prefilters__codeblock_wmk_3t4_sdc"><!-- --></a><code>select * from 
        vector_search(
            TABLE('some_VDMO'),
            'some_search_text',
            'DateType=''2024-05-08''',
            10)</code></pre>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e62 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Expressions Types" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e56 ">Pre-filtering on a field which is of string data type with the LIKE
              operator.</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e59 ">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>select * from
vector_search(
TABLE('some_VDMO'),
'some_search_text',
'StrField LIKE ''prefix%''',
10)
</code></pre>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d166452e62 ">
              <p>The LIKE operator must be used with a value with a single trailing wildcard
                character (%). The following are examples of invalid LIKE
                filters.</p>
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>'StrField LIKE ''%prefix%'''
'StrField LIKE ''%prefix'''
'StrField LIKE ''prefix%suffix'''</code></pre>
            </td>

          </tr>
        </tbody>
      </table>

## Case Sensitivity on Pre-filtering Fields

Names of pre-filtering fields are case insensitive. For example, if the name of a field is `My_Column_c` , a filter expression with `my_column_c` correctly references that field. However, case matters for values used within filters. If the field has a value `SomeValue,`  the filter expression `My_Column_c='somevalue'` or `My_Column_c='SOMEVALUE'` results in a no-match—only the expression `My_Column_c='SomeValue'` matches that record.

## Default Pre-filtering Fields

The field `DataSource__c` from the chunk data model object (CDMO) is a default pre-filtering field. It is always available in pre-filtering queries.

## Pre-filtering Values for Objects in 1:N Relationships

When creating a search index, you can index only one pre-filtering value.

Consider this example. You create a search index in which the indexed chunk data model object (CDMO) is in a 1:N relationship with related records from which a pre-filtering value is extracted. In the relationship, the CDMO `{"chunkId":"1"}` matches both `{"filterRecordId"="123": "filterValue": "tag1"}` and `{"filterRecordId"="123": "filterValue": "tag2”}`.

Data 360 indexes only one of these filtered values for retrieval, and there’s no guarantee which one is indexed. For example, Data 360 may index`{"chunkId":"1", "filterValue":"tag1"}` or `{"chunkId":"1", "filterValue":"tag2"}` but not `{"chunkId":"1", "filterValue":["tag1", "tag2”]}`.