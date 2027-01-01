---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f6af4152d3f7fbed00a4d6eb20e48f8002ccd084433ccf591a98748812053997
title: Merge and Transform Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/pi_connect_merge_transform.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.pi_connect_merge_transform.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 775c0915ff0f35f2108149ffe39898735c04483aedc233ad622e2c3aebbeec75
description: When you build an event log from a data pipeline, you merge datasets with a join or append, and you transform columns with rules. Know how each merge type combines data and how a rule applies a condition and a transformation to a column, so that you choose the right operation for your data.
products:
  - Data 360
release: "264"
---
# Merge and Transform Operations

When you build an event log from a data pipeline, you merge datasets with a join or append, and you transform columns with rules. Know how each merge type combines data and how a rule applies a condition and a transformation to a column, so that you choose the right operation for your data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All Editions of Salesforce supported by <span>Apromore</span>.</td></tr></tbody></table>

In a data pipeline, the merge step combines two datasets into one, and the transform step maps, cleans, and reshapes columns into the event log format that Apromore uses. You perform these operations in the Merge and Transform steps of a data pipeline. See [Create a Data Pipeline](https://help.salesforce.com/s/articleView?id=data.pi_connect_data_pipelines_create.htm&release=264.0.0&type=5 "Build a data pipeline by using a block-based builder. You extract data from sources, shape it by using component blocks, and format it into an event log by using a process log block.").

## Merge Types

A merge combines two or more datasets with an operator. Apromore supports five merge types within a component block. You can combine multiple datasets by using either an Append or one of the Join operators within a single component block. You can also use a single dataset. In that case, the component outputs the entire file.

You can’t combine different merge type operations in the same component. For example, if you merged two datasets with a Join operation, you can’t use an Append operation to merge another component or dataset.

Join

Returns the records that have matching values in both tables.

Full Join

Returns all records when there's a match in either table.

Left Join

Returns all records from the left table and the matching records from the right table.

Right Join

Returns all records from the right table and the matching records from the left table.

Append

Adds the second log (the child process) to the end of the first log (the parent process). Use it to combine logs from the same process across different time periods.

For a join, map the key column from the first source to the matching key column in the second source. For example, map broker in the first dataset to broker in the second dataset.

## Transform Rules

You clean and reshape a column by adding a rule. You can add a direct rule to apply an operation directly to a column, or you can add a conditional rule. A conditional rule uses an IF-THEN-ELSE statement to apply an operation only when a condition is true. It includes a condition (the IF), an operation (the THEN), and an optional alternative operation (the ELSE).

You combine conditions with AND and OR, and you chain rules so that one rule's result feeds the next. When you chain rules, the previous rule's result becomes available as the `PREVIOUS_RULE_RESULT` source for the next rule's condition. A rule for a column can't reference that same column.

## Operators

An operator compares a column to an entered value or to another column. Apromore supports these operators.

- Is equal to, is not equal to, less than, greater than, less than or equal to, and greater than or equal to.
- Is null and is not null.
- Is empty and is not empty.
- Is of type, which tests for a date time, numerical, or string value. For date time, you can also specify the format of the timestamp.
- Contains pattern, which tests whether the column contains a value. To match a Java regular expression instead, click **Regex** and enter the pattern using Java regular expression syntax.

You select the comparison column from one of two sources.

User columns

Use the values as they appear in the transform step, so they reflect your merge and transform changes.

Original columns

Use the values from the initially extracted log, in the format`log_name.column_name`.

## Operations

Apromore supports these operations.

Value

Sets a fixed value or the value of a selected column.

Delete entire row

Removes the row when the condition is true.

Concatenation

Joins two columns, with an optional separator.

Find and replace

Replaces occurrences of a string.

Find and extract

Extracts a substring with a Java regular expression.

Trim

Removes a specified number of characters from the beginning or end of a string.

Addition, Subtraction, Multiplication, and Division

Performs arithmetic function on two columns.

Add duration and Subtract duration

Add or subtract time from a timestamp column.

Max, Min, and Average

Return that value from two columns.

For **Find and extract**, you enter your own regular expression or select a predefined one.

- `[-+]?\d+` matches whole numbers with an optional sign.
- `[-+]?\d*(\.\d+)?` matches numbers that include decimals.
- `\d{4}-\d{2}-\d{2}` matches dates in yyyy-MM-dd format.
- `\d{2}:\d{2}:\d{2}(\.\d+)?` matches times in hh:mm:ss format with optional milliseconds.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-process_intelligence-264-0-0-production-enus/03e69f77-cbc2-4df9-a1af-069bdf4124c6/images/icon_example.png)

Example

To combine a loan header table and a loan log with a join, add both to the merge canvas. Select the join operator and select the ID column as the join key for both tables. To avoid duplicate column names, select only one ID column in the transform step.

To classify cases by value, click **Create column** and name it`Invoice_class`. Add a rule: if the invoice amount is less than 1100000, set the value to `Low value`. Otherwise, set it to `High` value.

To drop unwanted rows, add a rule that uses the **Delete entire row** operation. For example, delete each row where the invoice amount is null.