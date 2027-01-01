---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f7f659e3ff7e292b32dbd949af27f11677ebc5314894aa4ab88122d1935463a5
title: B2C Commerce CSV File Technical Details
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_csv_file_technical_details.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_csv_file_technical_details.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c595024f6b8d1569cdb38d9c20fa68421605b674cc1844f9395aadff2c1c0ff
description: Reference information about CSV file structure, special characters, Excel formatting, and injection protection for B2C Commerce catalogs.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# B2C Commerce CSV File Technical Details

Reference information about CSV file structure, special characters, Excel formatting, and injection protection for B2C Commerce catalogs.

## CSV File Structure and Column Headers

The column headers in your CSV file represent your products' attributes. The header format depends on the attribute type:

- A standard attribute contains only the attribute name.
- A custom attribute begins with `c__`, for example, `c__fabric`.
- A site-specific attribute ends with `__siteID`, for example, `fragrance__globalsite`.
- A localized attribute ends with `__locale`, for example, `color__en`.

## Special Character Handling in Multi-Value Cells

When a cell contains multiple values, B2C Commerce uses semicolons to separate them. If a value itself contains a semicolon or backslash, B2C Commerce adds escape characters so the import process can read the value correctly.

- Semicolons in values: B2C Commerce adds a backslash before the semicolon. For example, values a;1, a;2, and a;3 appear as `a\;1;a\;2;a\;3`.
- Backslashes in values: B2C Commerce adds another backslash. For example, values a\\1, a\\2, and a\\3 appear as `a\\1;a\\2;a\\3`.

## Empty Cells During Import

The import ignores empty cells. If you delete a value from a cell, the catalog keeps the original value instead of replacing it with null.

## Excel and Encoding Considerations

Microsoft Excel changes the format of certain values, which can cause issues when you import the file back into Business Manager:

- Excel removes leading zeros, so product IDs that start with zero display incorrectly.
- Excel converts long numeric values to scientific notation.

Be aware of these changes if you plan to edit your CSV in Excel before importing. See [Import Your B2C Commerce Catalog Using a CSV File](https://help.salesforce.com/s/articleView?id=cc.b2c_import_catalog_csv.htm&release=264.0.0&type=5 "Import a CSV file to update an existing catalog in B2C Commerce Business Manager.").

## Injection Attack Protection

To protect your site from formula injection attacks, B2C Commerce inserts a zero-width joiner (ZWJ) character before any value that begins with `=`, `+`, `-`, or `@`. The ZWJ is invisible and B2C Commerce removes it when you import the file.

#### See Also

- [B2C Commerce Product Catalog CSV Files](https://help.salesforce.com/s/articleView?id=cc.b2c_csv_file.htm&release=264.0.0&type=5 "B2C Commerce Business Manager supports importing and exporting your catalogs in XML and CSV format. For an easier to read and edit version, export as a CSV file.")