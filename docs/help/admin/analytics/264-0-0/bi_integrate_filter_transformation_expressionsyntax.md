---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8eb05451ea2f710e5eac0371af8ff933b84b33b9086e51417709b4b94f337528
title: filter Expression Syntax
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_integrate_filter_transformation_expressionsyntax.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_filter_transformation_expressionsyntax.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68856c3b402e76b3596816d8407037dcb852f593601cd0e8d39680a50b360e21
description: You create a filter expression in the filter transformation based on one or more dimensions in a dataset. You can use a standard filter expression or a SAQL filter expression.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# filter Expression Syntax

You create a filter expression in the filter transformation based on one or more dimensions in a dataset. You can use a standard filter expression or a SAQL filter expression.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note

- String comparisons in a filter expression are case-sensitive.
- When you filter on a Salesforce ID field extracted in an upstream sfdcDigest node, use 18-character ID values in your filter expression. sfdcDigest nodes extract 18-character IDs, and the filter transformation performs string comparisons on ID fields.
    
    Example: `RecordTypeId:EQ:0126A0000016QfyQAE`

To use a standard filter expression, deselect the **Use SAQL** option in the dataflow editor, or use the `filter` parameter in the dataflow JSON. You can use these types of filter expressions.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29108e59">Filter Expression Syntax</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d29108e62">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Filter Expression Syntax" class="slds-cell-wrap" style="vertical-align:top;" headers="d29108e59 ">dim:EQ:value</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d29108e62 ">
            <p>True if the dimension and value are equal.</p>
            <p>Dataflow editor example:
              <kbd>StageName:EQ:Closed Won</kbd>
            </p>
            <p style="margin-bottom:0;">Dataflow JSON example:
              <code>"filter": "StageName:EQ:Closed
              Won"</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Filter Expression Syntax" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d29108e59 ">dim:R:val0:val1</td>

          <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d29108e62 ">
            <p>True if the left dimension falls within the specified range between
              val0 and val1.</p>
            <p>Dataflow editor example:
              <kbd>EmployeeId:R:100:1000</kbd>
            </p>
            <p style="margin-bottom:0;">Dataflow JSON example: <code>"filter": "EmployeeId:R:100:1000"</code></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Filter Expression Syntax" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d29108e59 ">dim:R:val</td>

          <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d29108e62 ">
            <p><code>true</code> if the dimension is greater
              than or equal to the value based on binary sort order. For example, value is <code>true</code> when the dimension is 'City' and the value is
              'Anderson' because ' 'City' &gt; 'Anderson').</p>
            <p>Dataflow editor example:
              <kbd>LastName:R:Li</kbd>
            </p>
            <p style="margin-bottom:0;">Dataflow JSON example: <code>"filter": "LastName:R:Li"</code></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Filter Expression Syntax" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d29108e59 ">dim:R::val</td>

          <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d29108e62 ">
            <p>True if the dimension is less than or equal to the value based on
              binary sort order.</p>
            <p>Dataflow editor example:
              <kbd>LastName:R::Levy</kbd>
            </p>
            <p style="margin-bottom:0;">Dataflow JSON example: <code>"filter": "LastName:R::Levy"</code></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Filter Expression Syntax" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d29108e59 ">dim:N:val</td>

          <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d29108e62 ">
            <p>True if the dimension and value are not equal.</p>
            <p>Dataflow editor
              example: <kbd>RoleName:N:Manager</kbd></p>
            <p style="margin-bottom:0;">Dataflow JSON example:
              <code>"filter": "RoleName:N:Manager"</code>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Filter Expression Syntax" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d29108e59 ">dim:EQ:val1|val2</td>

          <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d29108e62 ">
            <p>True if the dimension equals values val1 or val2. This filter
              expression uses the logical OR operator ( | ). You can compare the dimension value
              against more than 2 values. For example, to compare against 3 values, use the
              following syntax: dim1:EQ:val1|val2|val3.</p>
            <p>Dataflow editor example: <kbd>Lead
                Status:EQ:Open|Contacted</kbd></p>
            <p style="margin-bottom:0;">Dataflow JSON example: <code>"filter": "Lead Status:EQ:Open|Contacted"</code></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Filter Expression Syntax" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d29108e59 ">dim1:EQ:val1,dim2:EQ:val2</td>

          <td data-label="Description" dir="ltr" class="slds-cell-wrap" style="vertical-align:top;" headers="d29108e62 ">
            <p>True if dimension dim1 equals value val1 and dimension dim2 equals
              value val2. This filter expression uses the logical AND operator ( , ). You can
              compare more than 2 dimensions. For example, to compare 3 dimensions, use the
              following syntax: dim1:EQ:val1,dim2:EQ:val2,dim3:EQ:val3.</p>
            <p>Dataflow editor example:
              <kbd>Lead Status:EQ:Qualified,Rating:EQ:Hot</kbd>
            </p>
            <p style="margin-bottom:0;">Dataflow JSON
              example: <code>"filter": "Lead
                  Status:EQ:Qualified,Rating:EQ:Hot"</code></p>
          </td>

        </tr>
      </tbody>
    </table>

To use a SAQL filter expression, select the **Use SAQL** option in the dataflow editor, or use the `saqlFilter` parameter in the dataflow JSON. Use the SAQL filter statement in your expression without the `a = filter a by` part. See

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_example.png)

Example

This example returns rows where the Stage Name field contains Proposal/Price Quote or Negotiation/Review.

Dataflow editor: StageName in \["Proposal/Price Quote", "Negotiation/Review"\]

Dataflow JSON: `"saqlFilter": "StageName in ["Proposal/Price Quote", "Negotiation/Review"]"`

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-analytics-bi-264-0-0-production-enus/57e2b572-17b6-4bc6-a8bc-ed364b6420b6/images/icon_note.png)

Note In the JSON, escape double quotes in the filter with `\`.

For complete information about SAQL operators, see [Analytics SAQL Developer Guide](https://developer.salesforce.com/docs/analytics/bi-dev-guide-saql/guide/bi-saql-intro.html).

#### See Also

- [filter Transformation](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_filter_transformation.htm&release=264.0.0&type=5 "The filter transformation removes records from an existing dataset. You define a filter condition that specifies which records to retain in the dataset.")