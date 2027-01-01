---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cbce76ac23084a7afe933b25676eb375e4f3c5772e87f7084c42a768bad0bff6
title: Filter and Selection Syntax for Embedded Dashboards
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_embed_filters.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_embed_filters.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d55a872d74dd26976487ed52267a0509e727d287b75817172df43bf166072b45
description: To specify filters or dashboard selections that require JSON strings, use the Filter attribute of the LWC CRM Analytics Dashboard component or the Filter String attribute of the embedded CRM Analytics Dashboard Aura component.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Filter and Selection Syntax for Embedded Dashboards

To specify filters or dashboard selections that require JSON strings, use the Filter attribute of the LWC CRM Analytics Dashboard component or the Filter String attribute of the embedded CRM Analytics Dashboard Aura component.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note You can use a token to pass a value from the parent page. If the token resolves to multiple values, the resolved values are properly reflected in the resulting filter string.

## Filter Syntax

Use this syntax for filtering on dimensions. Example values syntax for measures and dates for both filters and selections follow further down.

```markup
{"datasets" : {
    "dataset1": [
      {
        "fields": ["field1"], 
        "filter": { 
            "operator": "in", 
            "values": ["$value1", "$value2"]
          }
        }
      ]
    }
  }
```

In this example, the dashboard filters the account name on the record page and shows only data related to that account name.

```markup
{"datasets": {
    "account":[
      {
        "fields":["Name"], 
        "filter": {
          "operator": "matches", 
          "values":["$Name"]
          }
        }
      ]
    }
  }
```

## Selection Syntax

With the selection option, the dashboard shows with all its data, and the specified dimension values are highlighted. The selection option can be used alone or with the filter option. Selection takes dimension values only. To use this option, the dashboard must include a query (step) of the specified id that groups by the specified group name. If a selection specifies a value that doesn't exist or if the query itself is unused (for instance, not attached to any widget), then the selection input is ignored and the dashboard appears with no selection applied.

This example applies the account name as a selection. With the selection option, the dashboard displays all of its data, and the specified values appear highlighted or selected within the dashboard.

```markup
{"steps" : {
    "Account_Step":  
      {
        "metadata": {"groups": ["Name"]}, 
        "values": ["$Name"]
      }
    }
  }
```

## Additional Filter and Selection Syntax Examples

Use this syntax for filtering or selecting with measures values.

```markup
{
    ...
    "values": [[value1]]
    ...
  }
```

Use this syntax for filtering or selecting with relative date range values.

```markup
{
    ...
    "values": [["year", 0], ["year", 2]]
    ...
  }
```

Use this syntax for filtering or selecting with open-ended relative date range values.

```markup
{
    ...
    "values": [null, ["year", 2]]
    ...
  }
```

Use this syntax for filtering or selecting with absolute date range. Use epoch times for this range.

```markup
{
    ...
    "values": [[1581033600000, 1585353600000]]
    ...
  }
```

## Syntax Reference Tables

Use these tables to understand the notation for the filters and selection syntax.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:40%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46854e113">Notation</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46854e116">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46854e119">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Notation" class="slds-cell-wrap" style="vertical-align:top;" headers="d46854e113 ">
              <code>datasets</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46854e116 ">The CRM Analytics datasets. Datasets have <code>fields</code> and a <code>filter</code>, described in
              the <a href="https://help.salesforce.com/s/articleView?id=analytics.bi_embed_filters.htm&amp;release=264.0.0&amp;type=5">Datasets Notation</a>
              table.</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d46854e119 ">
              <p style="margin-bottom:0;">Where to find it: In Analytics Studio, select <strong class="uicontrol">Edit</strong> on the
                dataset. The System Name is in the left panel of the edit page for the dataset. If
                your org has namespaces, include the namespace prefix and two underscores before
                the dataset system name.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Notation" class="slds-cell-wrap" style="vertical-align:top;" headers="d46854e113 ">
              <code>steps</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46854e116 ">The step names to reference for the selection. Steps have <code>metadata</code> and <code>values</code>, described in the <a href="https://help.salesforce.com/s/articleView?id=analytics.bi_embed_filters.htm&amp;release=264.0.0&amp;type=5">Steps Notation</a>
              table.</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d46854e119 ">
              <p style="margin-bottom:0;">Where to find it: In Analytics Studio, select <strong class="uicontrol">Edit</strong> on the
                dashboard. Select the widget to apply the selection on. The step name is
                <strong class="uicontrol">ID</strong> value on the <strong class="uicontrol">Query</strong> tab.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

  
| Datasets Notation | Description | Notes |
| --- | --- | --- |
| `fields` | A list of [Dimensions](https://help.salesforce.com/s/articleView?id=analytics.bi_glossary.htm&release=264.0.0&type=5) or [Measures](https://help.salesforce.com/s/articleView?id=analytics.bi_glossary.htm&release=264.0.0&type=5) in the CRM Analytics dataset. | Where to find it: Click the **Explore** icon to open the widget. Then select **Show SAQL** from the Options menu. For dimension names, look for “group by” statements. For measure names, look for statements with functions such as “sum” or “stddev.” |
| filter | The filter to apply to the dashboard data. Filters have `operators` and `values`, described in the [Filter Notation](https://help.salesforce.com/s/articleView?id=analytics.bi_embed_filters.htm&release=264.0.0&type=5) table. | The filter takes dimension or measure values, described in the next table. |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:40%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46854e292">Filter Notation</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46854e295">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46854e298">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Filter Notation" class="slds-cell-wrap" style="vertical-align:top;" headers="d46854e292 ">
              <code>operator</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46854e295 ">The filter operator.</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d46854e298 ">
              <p>Supported operators for dimensions: in, not in, matches</p>
              <p style="margin-bottom:0;">Supported operators
                for measures: <code>==</code>, <code>!=</code>, <code>&gt;=</code>, <code>&gt;</code>, <code>&lt;=</code>,
                <code>&lt;</code>
              </p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Filter Notation" class="slds-cell-wrap" style="vertical-align:top;" headers="d46854e292 ">values</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46854e295 ">The values to use for the filter. These values can be statically specified or
              inserted dynamically from the page context using the <code>$</code> prefix like <code>DOCSPORTALPRESERVEDHTML1TOKENlt;FieldName&gt;</code>.</td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d46854e298 ">
              <p style="margin-bottom:0;">Where to find it: In Setup, find the object you want, and select
                <strong class="uicontrol">Fields</strong>. Use the Field Name, also known as the API Name.
                For custom fields, use the name with “__c” at the end.
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:40%">
          <col style="width:40%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46854e382">Steps Notation</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46854e385">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d46854e388">Notes</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Steps Notation" class="slds-cell-wrap" style="vertical-align:top;" headers="d46854e382 ">
              <code>metadata</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46854e385 ">
              <p style="margin-bottom:0;">The step metadata.</p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d46854e388 ">
              <p style="margin-bottom:0;">Any <code>groups</code> listed for the grouping must be
                referenced in the <code>values</code>.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Steps Notation" class="slds-cell-wrap" style="vertical-align:top;" headers="d46854e382 ">
              <code>values</code>
            </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d46854e385 ">
              <p style="margin-bottom:0;">The list of step values to use for the selection. These step values can be
                statically specified or inserted dynamically from the page context using the
                <code>$</code> prefix like <code>DOCSPORTALPRESERVEDHTML2TOKENlt;FieldName&gt;</code>.
              </p>
            </td>

            <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d46854e388 ">
              <p style="margin-bottom:0;">Where to find it: In Setup, find the object you want, and select
                <strong class="uicontrol">Fields</strong>. Use the Field Name, also known as the API Name.
                For custom fields, use the name with “__c” at the end.
              </p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note The preceding syntax became available in Spring ‘17. The previous syntax remains supported, and it works the same as the new selection option. The new syntax is recommended for use, as it has better performance. For reference, here’s the previous syntax:

```markup
{ "datasetSystemName1": {"field1": ["$value1"]}, "datasetSystemName2": {"field1": ["$value1", "$value2"],"field2": ["$value3"]} } 
```

For example:

```markup
{"opportunity": {"AccountId': ["$Id"]}}
```

Prevent users from exposing more data by locking or hiding filters. With the **Locked** option, the Filters menu appears in the embedded dashboard header, but users can’t modify or delete the filters. With the **Hidden** option, the Filters menu doesn’t appear in the embedded dashboard header.

Locked and hidden options can only be used for filters and not for selections. Add the options in the filter’s JSON with a boolean value. For example, `“locked”:false,”hidden”:true`

When setting up locked or hidden filters for embedded dashboards, keep in mind these considerations.

- Locked and hidden filters are applied on the dashboard. If a filter makes a field visible, users see the field even when you’ve restricted access to filters with one of these options.
- Locked and Hidden options aren’t automatically applied in linked dashboards or lens explorations. The options are applied only on the dashboard where specified.
- Locked and Hidden options are applied to a dashboard when embedded or when opened in CRM Analytics Studio or Analytics tab.
- When locked or hidden filters are applied to the dashboard, the **My Views** menu isn’t visible to users.