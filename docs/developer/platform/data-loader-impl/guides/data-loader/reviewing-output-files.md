---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 4f2b0b58dca30351c7c0efea11fdc33b0d1abc3f45bd8a3342efcc1077c3ab28
title: Review Data Loader Output Files
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/data-loader-impl/guides/data-loader/reviewing-output-files.md
canonical_url: https://developer.salesforce.com/docs/platform/data-loader-impl/guide/reviewing-output-files.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bb4520bb6089840158e003415e15aea4a43b3a6eb390c354259a270d57cba674
products:
  - Salesforce Platform
---

# Review Data Loader Output Files

After an import or export, Data Loader generates two CSV output files that contain the results of the operation. One file name begins with `success`, and the other starts with `error`. Both files have the extension `.csv`. Use the Data Loader CSV file viewer to open the files. Specify the folder containing `success` and `error` CSV files in the `Finish` step of an operation.

## Before You Begin

**note:** Export operations don’t generate a success file by default. To generate a success file when exporting data, check **Generate status files for exports** in the Advanced Settings dialog.

1.  Choose **View** | **View CSV**.

2.  Specify the number of rows to view. Each row in the CSV file corresponds to one Salesforce record. The default is 1,000.

3.  To view a specific CSV file, click **Open CSV**. To view the last success file, click **Open Success**. To view the last error file, click **Open Error**.

4.  To open the file in an external program, such as Excel, click **Open in External Program**.

    The success file contains the successfully loaded records, including a column with the newly generated record IDs. The error file contains the rejected records, with a column that describes why the load failed. If the object you’re exporting has a column named “success” or “error”, your output file columns could display incorrect information. To avoid this problem, rename the columns.

5.  To return to the CSV Chooser window, click **Close**. To exit the window, click **OK**. To generate success files when exporting data, select `Generate status files for exports`.


