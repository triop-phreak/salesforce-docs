---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d9806804bcb3282407eb79149e6bc542faaef8d177c86e0643de94ed3761b3f
title: Considerations for Preparing a CSV File for Upload
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/considerations_for_csv_file_upload.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.considerations_for_csv_file_upload.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4b0d2503c452f041beba3db402637369921696381fc0caab27d41a8e126dced7
description: Let’s look at the prerequisites and considerations to prepare your CSV file. Ensure that the file complies with the specified format to make sure that your CSV upload goes smoothly and that all the data is added or updated successfully.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Considerations for Preparing a CSV File for Upload

Let’s look at the prerequisites and considerations to prepare your CSV file. Ensure that the file complies with the specified format to make sure that your CSV upload goes smoothly and that all the data is added or updated successfully.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions for clouds that have Business Rules Engine enabled</td></tr></tbody></table>

## Prerequisites

- Ensure that each column has a header and that the header names have no spaces. Header names are used as input and output variables in the expression set that calls the decision matrix.
- If you use a CSV file to update data in an existing decision matrix version, ensure that the header names in the file match the header names in the matrix.
- If you use a CSV file to create a new decision matrix version, ensure that each row is a unique combination of input values.
- For numeric data in your CSV file, ensure that every value in the same column has the same number of decimal places. When a rule calls a decision matrix, ensure that the values in the Number, Currency, and Percent type columns match exactly. For example, 20 and 20.00 don't match.

## Considerations

- You can upload up to 50,000 from a CSV file to a matrix version at a time.
- After uploading a CSV file, you can't rename columns if the matrix has more than 1,000 rows.
- Multiple rows can contain the same output value or combination of values for different input values.
- If two rows in the CSV file have the same input values, only the first row is uploaded.
- If the cell values in the CSV file start with the special characters =, +, -, or @, the cell values are prefixed with a single quote (') in the decision matrix version. If the numeric columns in the CSV file have negative integers in cells, the minus sign for the cell values is retained in the matrix version without prefixing a single quote.
- When you use a CSV file to update a decision matrix version, the file is scanned for new rows. The file is also scanned for rows that have the same input values but different output values from the matrix. You can select one of these options:
    - **Overwrite Duplicate Rows**: If the CSV file rows and the matrix version rows have the same input values but different output values, this option updates the matrix version with the output values and new rows from the CSV file.
    - **Import New Data**: Ignores rows with duplicate input values and uploads only the new rows from the CSV file.
- When you import a CSV file to the decision matrix, any field value that begins with the +, -, @, or = operator is appended with a single quote. Prefix the values to make sure that the values are treated as text and not processed as formulas.