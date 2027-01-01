---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8eae3b784fdbf767a201a228a7839a8d6e62b837c6aef7171b1b819c6c9bf76
title: Data Explorer Columns and Filters
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_edit_data_explorer_columns.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_edit_data_explorer_columns.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd302c3ddbbbdf0011bd9c619afd6202452be64263e923d3d935d88280ccb28a
description: You can personalize your data view in Data Explorer to show only the most relevant data for your selected object in Data 360. You can show up to 10 columns, which are organized alphabetically by default. You can sort the column data in ascending or descending order.
products:
  - Data 360
release: "264"
---
# Data Explorer Columns and Filters

You can personalize your data view in Data Explorer to show only the most relevant data for your selected object in Data 360. You can show up to 10 columns, which are organized alphabetically by default. You can sort the column data in ascending or descending order.

After selecting your object type and object, your data appears on the Data Explorer dashboard. You can edit columns to change the data that appears for that object. For a calculated insight object, include at least one dimension and one measure for your columns.

You can add a filter to your data to show or exclude values. Select the filter icon to add a filter. You can use these operators when building the filter logic. Don’t use commas with numbers in the Value field. For example, use 1000, not 1,000. Strings in the Value field are case-sensitive.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <thead class="slds-text-title_caps ">
        <tr><th class="slds-cell-wrap" scope="col" id="d258398e37">Operator</th>
        <th class="slds-cell-wrap" scope="col" id="d258398e40">Description</th>
      </tr></thead>
      <tbody><tr class="">
        <td class="slds-cell-wrap" data-label="Operator" headers="d258398e37">equals</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d258398e40">Use the 'equals' operator to evaluate if the value of the selected
          field equals the specified input value. For example, if you want to select
          all the records where Account is 100001, then use 'equals' operator and
          supply 100001 as input Value.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Operator" headers="d258398e37">not equals</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d258398e40">Use the 'not equals' operator to evaluate if the value of the selected
          field isn’t equal to the specified input value. For example, if you want to
          select all the records where Account isn’t equal to 100001, then use 'not
          equals' operator and supply 100001 as input Value.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Operator" headers="d258398e37">greater than</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d258398e40">Use the 'greater than' operator to evaluate if the value of the
          selected field is greater than the specified input value. For example, if
          you want to select all the records where Account is greater than 100001,
          then use 'greater than' operator and supply 100001 as input Value.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Operator" headers="d258398e37">greater than or equal to</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d258398e40">Use the 'greater than or equal to' operator to evaluate if the value of
          the selected field is greater than or equal to the specified input value.
          For example, if you want to select all the records where Account is greater
          than or equal to 100001, then use 'greater than or equal to' operator and
          supply 100001 as input Value.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Operator" headers="d258398e37">less than</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d258398e40">Use the 'less than' operator to evaluate if the value of the selected
          field is less than the specified input value. For example, if you want to
          select all the records where Account is less than 100001, then use 'less
          than' operator and supply 100001 as input Value.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Operator" headers="d258398e37">less than or equal to</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d258398e40">Use the 'less than or equal to' operator to evaluate if the value of
          the selected field is less than or equal to the specified input value. For
          example, if you want to select all the records where Account is less than or
          equal to 100001, then use 'less than or equal to' operator and supply 100001
          as input Value.</td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Operator" headers="d258398e37">like</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d258398e40">Use the 'like' operator to evaluate if the value of the selected field
          matches the characters of the text string in the specified input value. The
          'like' operator supports only text data types. <p>The operator provides a
            mechanism for matching partial text strings and includes support for '%'
            wildcard. For example, 'appl%' matches appleton, apple, and appl, but
            not Bappl.</p>
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Operator" headers="d258398e37">in</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d258398e40">Use the 'in' operator to evaluate if the value of the selected field is
          <strong>in</strong> a comma-separated list. The 'in' operator doesn't support date
          and datetime data types. For example if you want to select all records from
          certain countries in APAC Region you can use 'in' operator and specify the
          list of countries like Japan, Taiwan, S Korea.
        </td>
      </tr>
      <tr class="">
        <td class="slds-cell-wrap" data-label="Operator" headers="d258398e37">not in</td>
        <td class="slds-cell-wrap" data-label="Description" headers="d258398e40">Use the 'not in' operator to evaluate if the value of the selected
          field is <strong>not</strong> in a multivalue comma-separated list. The 'not in'
          operator doesn't support date and datetime data types. For example if you
          want to omit all records from certain countries in APAC Region you can use
          'not in' operator and specify the list of countries like Japan, Taiwan,
          S.Korea. </td>
      </tr>
    </tbody></table>

![Adding a filter to Data Explorer](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/cdp_data_explorer_add_filter_icon.png)