---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8b86a9414f2fb742a5d63ac5cf43cd248f20ae9861c06d0080b3b40cf1b663db
title: Using the Aggregate Node
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_using_the_aggregate_node.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_using_the_aggregate_node.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: db8a03d2a1bd615be23376ed4eb4b8426ccdb79bfd4050c74d82f623acf7090a
description: The aggregate node performs a calculation on a set of values and returns a single value. For example, Average returns the average value of a numerical column. You can use dimensions to roll up the records to a higher granularity. Dimensions, which are typically textual, categorize and describe data by supplying qualitative data points. They are commonly used to filter and segment data based on specific characteristics, such as customer ID, product type, location, or date. Dimensions provide context for measurements, which allows for analysis across different aspects of a dataset.
products:
  - Data 360
release: "264"
---
# Using the Aggregate Node

The aggregate node performs a calculation on a set of values and returns a single value. For example, Average returns the average value of a numerical column. You can use dimensions to roll up the records to a higher granularity. Dimensions, which are typically textual, categorize and describe data by supplying qualitative data points. They are commonly used to filter and segment data based on specific characteristics, such as customer ID, product type, location, or date. Dimensions provide context for measurements, which allows for analysis across different aspects of a dataset.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note For real-time insights, aggregate nodes must use fields with a real-time source. Otherwise, the result is blank.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Approximate Count Distinct</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Calculates the relative rank of a row within a group of rows.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Average</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Calculates the average of all the values in the selected field.</p>
            <p style="margin-bottom:0;" dir="ltr">Supports numerical values.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Count</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Counts all values in the selected field.</p>
            <p style="margin-bottom:0;" dir="ltr">Supports date, text, and boolean measures.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Dense Rank</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns the rank of each row within a result set partition, with no gaps in the
            ranking values.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">First Value</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns the first value from the unsorted data records. The results may change in
            a future insight processing job. For a consistent result use the Min or Max. </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Last Value</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns the first value from the unsorted data records. The results may change in
            a future insight processing job. For a consistent result use the Min or Max.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Lead</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns the value from the preceding row. </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Maximum</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Calculates the maximum value of the selected field.</p>
            <p style="margin-bottom:0;" dir="ltr">Supports numerical values.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Minimum</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p dir="ltr">Calculates the minimum value of the selected field.</p>
            <p style="margin-bottom:0;" dir="ltr">Supports numerical values.</p>
          </td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">NTile</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Distributes the rows in an ordered partition into a specified number of groups.
            The groups are numbered, starting at one. For each row, NTILE returns the number of
            the group to which the row belongs.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Percent Rank</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Calculates the relative rank of a row within a group of rows.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Rank</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns the rank of each row within the partition of a result set. The rank of a
            row is one plus the number of ranks that come before the row in question.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Row Number</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Returns the sequential number of a row within a partition of a result
            set.</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Sum</td>

          <td class="slds-cell-wrap" style="vertical-align:top;">Calculates the total by adding all values in the selected field. Supports
            numerical values.</td>

        </tr>
      </tbody>
    </table>