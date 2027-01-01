---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 188d0d8fc82f0fad51c31be636d9d0461061d61769bd88cfdcb1100427975419
title: Filter Expressions for Data Cloud Read KPIs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_filter_expression_read_kpi.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_filter_expression_read_kpi.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 129042d57d71d3703810983f8eeb451957c4db51b07fe7e2c03944befe64d39e
description: Use the Data Source Filter Expression field of a Data Cloud Read KPI definition to read only specific rows of the Accrual Output Decorated data lake object (DLO). You can filter on the columns of the DLO, including custom columns that you added to the DLO.
products:
  - Consumer Goods
release: "264"
---
# Filter Expressions for Data Cloud Read KPIs

Use the Data Source Filter Expression field of a Data Cloud Read KPI definition to read only specific rows of the Accrual Output Decorated data lake object (DLO). You can filter on the columns of the DLO, including custom columns that you added to the DLO.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions where Trade Promotion Management, Data Cloud, and CRM Analytics
              are enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

## Filter Syntax and Rules

A filter is a JSON array of conditions. Each condition has three parts: `field`, `op`, and `value`.

```json
[{"field":"CompensationModel__c","op":"=","value":"LumpSum"}]
```

- A row is read only if it meets all conditions; filters don’t support OR operators. To read rows that match one of several values, use `IN`. To sum rows that require different conditions, create a Data Cloud Read KPI for each set of conditions and add a calculated KPI to sum them.
- If you leave the field blank, the KPI reads all rows of its measure code and accrual types.
- The field holds up to 1,024 characters. A filter can have up to 50 conditions, and `IN` can include up to 1,000 values.
- When you save the KPI definition, validation checks only that the filter is a valid JSON array of conditions. When you click **Update Configuration** on the KPI set, the columns, operators, and values are checked against the DLO in Data Cloud.

## Field Names

- Enter the column API name as it appears in Data Cloud, for example, `CompensationModel__c`. Field names aren’t case-sensitive.
- In orgs with a namespace prefix, the column names of the DLO include the prefix, for example, `cgcloud__CompensationModel__c`. Check the column names of the DLO in Data Cloud.
- You can filter on columns with the data types Text, Number, Date, DateTime, and Boolean.

## Operators and Values by Data Type

   
| Data type | Operators | How to enter the value | Example |
| --- | --- | --- | --- |
| Text | `=`, `!=`, `>`, `<`, `>=`, `<=`, `IN` | In quotes, 1 to 255 characters. The value must match exactly as entered. | `{"field":"PromotionPhase__c","op":"=","value":"Committed"}` |
| Number | `=`, `!=`, `>`, `<`, `>=`, `<=`, `IN` | Without quotes, for example, `100` and not `"100"`. | `{"field":"MonthIndexOfAccrual__c","op":"<=","value":6}` |
| Date | `=`, `!=`, `>`, `<`, `>=`, `<=`, `IN` | In quotes, in YYYY-MM-DD format. | `{"field":"EffectiveDate__c","op":">=","value":"2026-01-01"}` |
| DateTime | `=`, `!=`, `>`, `<`, `>=`, `<=`, `IN` | In quotes, using ISO 8601 format: YYYY-MM-DD, or YYYY-MM-DDTHH:MM:SS with Z or an offset such as +01:00. The `=` operator matches only the exact timestamp. | `{"field":"CreatedDate__c","op":">=","value":"2026-01-01T00:00:00Z"}` |
| Boolean | `=`, `!=`, `IN` | Without quotes: `true` or `false` | `{"field":"IsLumpSum__c","op":"=","value":true}` |

To use `IN`, enter a list of values in square brackets: `{"field":"CategoryLabel__c","op":"IN","value":["Category A","Category B"]}`.

## Filter Examples

 
| To Read | Filter Expression |
| --- | --- |
| Lump-sum tactics only | `[{"field":"CompensationModel__c","op":"=","value":"LumpSum"}]` |
| All tactics except lump-sum tactics | `[{"field":"CompensationModel__c","op":"!=","value":"LumpSum"}]` |
| Two categories | `[{"field":"CategoryLabel__c","op":"IN","value":["Category A","Category B"]}]` |
| Accruals of the first quarter of 2026 | `[{"field":"EffectiveDate__c","op":">=","value":"2026-01-01"},{"field":"EffectiveDate__c","op":"<=","value":"2026-03-31"}]` |
| Rows with an open liability | `[{"field":"OpenLiability__c","op":">","value":0}]` |
| Lump-sum tactics of two brands | `[{"field":"CompensationModel__c","op":"=","value":"LumpSum"},{"field":"BrandLabel__c","op":"IN","value":["Brand A","Brand B"]}]` |
| Rows created on or after a point in time | `[{"field":"CreatedDate__c","op":">=","value":"2026-03-01T00:00:00Z"}]` |
| A custom column, for example, region | `[{"field":"Region__c","op":"IN","value":["North","South"]}]` |
| A custom Boolean column | `[{"field":"IsLumpSum__c","op":"=","value":true}]` |

In orgs with a namespace prefix, add the prefix to every field name, for example `cgcloud__CompensationModel__c`.

## What You Can’t Filter

- **Promotion, Tactic, and Measure Code:** The KPI automatically reads data for the open promotion and the measure code specified in the KPI definition. Filters on `Source1Id__c`, `Source2Id__c`, or `MeasureCode__c` aren’t supported.
- **Accrual Type:** Select the accrual types in the **Data Source Accrual Type** field, not in the filter expression.

## Messages and How To Fix Them

   
| When Displayed | Message | Cause | How to Fix |
| --- | --- | --- | --- |
| When saving | Enter the filter expression for KPI {name} as a JSON array of conditions. Each condition needs a field, an op, and a value. Use a list of values with IN. | The text isn’t valid JSON, isn’t enclosed in square brackets, a condition is missing field, op, or value, a value is empty, or IN has an empty or missing list. | Enclose the conditions in square brackets, each with field, op, and value. Enclose text in double quotes. |
| At Update Configuration | … has no column "{field}" (case-insensitive) | The column doesn’t exist in the DLO, or the namespace prefix is missing. | Check the column name in Data Cloud and add the prefix if the org has one. |
| At Update Configuration | … op "{op}" is not allowed, allowed operators: = != > < >= <= IN | The operator isn’t supported, for example LIKE or ==. | Use one of the supported operators: =, !=, >, <, >=, <=, or IN. |
| At Update Configuration | … op > is not allowed for {field} (Boolean), allowed: = != IN | An ordering operator was used on a Boolean column. | Use =, !=, or IN. |
| At Update Configuration | … value of {field} (Number) must be a finite number, not <string> | The number is enclosed in quotes. | Remove the quotes, for example, 100. |
| At Update Configuration | … value of {field} (Boolean) must be true or false, not <string> | A Boolean value is enclosed in quotes, for example, "true" or entered as 1 or 0. | Enter true or false without quotes. |
| At Update Configuration | … value of {field} (Text) must be a string, not <number> | A text column value is missing quotes | Enclose the value in double quotes, for example, "100". |
| At Update Configuration | … value of {field} (Date) must be a date YYYY-MM-DD | An unsupported date format or an invalid date. | Enter the date in YYYY-MM-DD format, for example, 2026-03-31. |
| At Update Configuration | … value of {field} (DateTime) must be an ISO 8601 date or date time | An unsupported date and time format. | Enter the timestamp in ISO 8601 format, for example, 2026-03-01T00:00:00Z. |
| At Update Configuration | … field {field} is set by the reader from the request and cannot be filtered | A filter condition is applied to the promotion, tactic, or measure code. | Remove the condition. |
| At Update Configuration | … has the data type "{type}", supported: Text, Number, Date, DateTime, Boolean | The column has an unsupported data type. | Filter on a column with a supported data type. |
| At Update Configuration | … value of {field} must have 1 to 255 characters | A text value is empty or exceeds 255 characters. | Update the value to be between 1 and 255 characters. |

Messages generated when you click **Update Configuration** start with Invalid Data Cloud configuration: and specify the KPI name, condition number (starting at 0), and field name. They don’t show the entered value.