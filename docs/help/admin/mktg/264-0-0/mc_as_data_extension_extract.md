---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 148199e3432c7427813e911b4fb9a1a8f053acadd52c57b407fbf454552563ad
title: Data Extension Extract in Automation Studio
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_as_data_extension_extract.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_as_data_extension_extract.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d8318e8a798c8b40e807173bdfa9e2755b86c68b2e9127657e0ae1b2ba5e3020
description: This Automation Studio data extract type extracts information from a data extension and places it in a delimited file.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Data Extension Extract in Automation Studio

This Automation Studio data extract type extracts information from a data extension and places it in a delimited file.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note Using a standard data extension extract doesn't guarantee that the extracted rows are in the same order they were inserted. To enforce a specific order, create a custom extract.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note When you export a Decimal field, the extract file omits the zero before the decimal point. To keep that zero in the file, store the value in a Text field.

The data extension extract type requires this information in the fields section:

- The character you want to use to delimit each column. The default is a comma, but you can enter tab for a tab-delimited file or | for a pipe-delimited file.
- For DECustomerKey, enter the data extension’s external key.
- HasColumnHeaders determines whether the extract file includes column headers.
- TextQualified determines whether text within the data extension appears within double quotation marks.
- UsesLineFeed determines whether a new line is generated based on the field selected in the data extension.

The data extension extract type also supports these optional settings. Each setting is turned off by default, so the existing extracts are unaffected unless you turn on settings for them.

- Add\_Selected\_File\_Encoding writes the output file using the encoding that's selected in Output Format. When off, the file uses the default encoding (UTF-16).
- Output Format sets the character encoding of the output file when Add\_Selected\_File\_Encoding is on. The default is UTF-16.
- Convert\_All\_Dates\_to\_Selected\_Timezone converts all date and time columns in the output from server time to the time zone that's selected in Timezone. When off, dates aren't converted.
- Timezone sets the time zone that's applied to date and time columns when Convert\_All\_Dates\_to\_Selected\_Timezone is on.
- Add\_Timestamp\_to\_File\_Name controls the datepart in the output file name. The datepart is the text after the last underscore in the file name. When this setting is turned on, the datepart in the output file name is retained in the file name. When off, the datepart is removed from the file name.
- Create\_Tar\_Gz\_Output\_File compresses the output file into a gzip-compressed tar archive (.tar.gz) in the output folder. The archive uses the base file name with a .tar.gz extension. For example, MyExtract.csv produces a file with the name MyExtract.tar.gz.

Create a file transfer activity and select **Move a File From Safehouse** as the File Action. Add the name of the file from the data extension data extract in the File Naming Pattern field to move the extract to another file location.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_journeys_and_automations-264-0-0-production-enus/7ad22e61-b10f-422c-8f92-5da260e59711/images/icon_note.png)

Note Make sure to use the same file naming pattern for the file transfer activity that you use when setting up the data extension extract using the data extract activity.

Save both the data extract and the file transfer activity. Then, create an automation that includes the data extract as the first step with the file transfer activity next. You can run the automation one time or set it to run at scheduled times. Use third-party FTP software to move the file from your chosen file location to your computer.