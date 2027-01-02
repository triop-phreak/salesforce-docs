---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: a7eaea7ba51af25ca5487031aafcfb344a4894948bc7815c9422aea539c60455
title: Use Supported Date Formats
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/dataloader/dataloader-help/guides/supported-date-formats.md
canonical_url: https://developer.salesforce.com/docs/platform/dataloader/guide/supported-date-formats.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e8d8e37dfa5bd0881c3247fbcbfd65bdbc95d7dbd09f9d7926d864201dd9ee41
products:
  - MuleSoft
---
# Use Supported Date Formats

In Dataloader from MuleSoft, imports accept American (**MM/DD/YYYY**) and European (**DD/MM/YYYY**) date patterns, depending on your settings. Use a supported format in your CSV files to make sure date fields process correctly.

## Date Formats

- MM/DD/YYYY (example: 04/23/2012)

- DD/MM/YYYY (example: 23/04/2012)

- YYYY-MM-DD (example: 2012-03-25)

## Date-Time Formats

- Military time zones: MM/DD/YYYYThh:mm:ss.mmmZ (example: 02/20/1987T12:04:12.000Z)

- Three-letter time zones with offset: MM/DD/YYYYThh:mm:ss.mmmXXX+hh:mm (example: 02/20/1987T12:04:12.000GMT+03:00)

- Three-letter time zones: MM/DD/YYYYThh:mm:ss.mmmXXX (example: 02/20/1987T12:04:12.000GMT)

- Three-letter time zones: YYYY-MM-DDThh:mm:ss.mmmXXX (example: 2012-03-25T12:04:12.000GMT)

## Change Date and Time Settings

To set the default date format and time zone:

1. Open **Settings**, then open **Date/Time**.

2. Choose the date format and time zone you want.

![Settings Date and Time tab with default date format and time zone controls.](https://developer.salesforce.com/docs/media/supported-date-formats-settings.png '{"class": "image-framed image-lg"}')

## See Also

- [User Menu and Settings](https://developer.salesforce.com/docs/platform/dataloader/guide/user-menu-settings.md)
- [Importing Data into Salesforce](https://developer.salesforce.com/docs/platform/dataloader/guide/import-data.md)
- [Export Data from Salesforce](https://developer.salesforce.com/docs/platform/dataloader/guide/export-data.md)
