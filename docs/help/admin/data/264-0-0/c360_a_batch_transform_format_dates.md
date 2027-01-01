---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 64d9e09d1e317c0486f2adfc1897e167397abe6319fe0b006603561b993ec49d
title: "Format Dates Transformation: Standardize the Date Format in a Column"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_batch_transform_format_dates.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_format_dates.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a188cec652ec29faf23c6b40a49b198e2a6b26c9e848d9575ab0309fc7744d33
description: Standardize the format for all dates in a text column with the Format Dates transformation. With a consistent format, you can correctly filter and group records by date, including filtering by date component, such as month. A consistent format also ensures that you can successfully convert the column type from Text to Date.
products:
  - Data 360
release: "264"
---
# Format Dates Transformation: Standardize the Date Format in a Column

Standardize the format for all dates in a text column with the Format Dates transformation. With a consistent format, you can correctly filter and group records by date, including filtering by date component, such as month. A consistent format also ensures that you can successfully convert the column type from Text to Date.

1. In a Transform node, select the text column that contains dates in the Preview tab.
2. In the Transform toolbar, click the **Format Dates** button (![Format Dates button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_button_formatDates.png)).
3. Enter the original date formats in the selected column. The Date Format transformation assumes the first matching format shown in the Original Formats search box is the correct one. For example, if a date is 01/06/2023, the date format could be `dd/MM/yyyy` or `MM/dd/yyyy`.
4. Select the desired date format in the **Change To** field.
5. To convert a text column with dates to a Date column type, select **Convert column type to Date**.
6. Under **Show Results In**, select whether the new values appear in a new column and whether to keep the original column.
7. If you elect to create a column, set the label under **Column Label**.
8. To add the transformation to the Transform node, click **Apply**.
9. To view the canvas area, click the **Collapse** button (![Collapse button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/resources-global/analytics/images/bi_button_collapse.png)).

When you run the batch data transform, the transformation replaces the dates in the existing column with dates in the specified format. If the transformation can't determine the date's original format or the date doesn’t have a value for a date component, then it replaces the date with null. For example, if you standardize on the `MM/dd/yyyy:hh:mm:sssz` format and a date value doesn’t have the seconds date component (`sssz`), then the transformation replaces the date with null.