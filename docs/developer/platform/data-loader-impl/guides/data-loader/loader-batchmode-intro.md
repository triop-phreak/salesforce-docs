---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6fd255d6a012a6de114b136766b00b66aa72ba832ebc1b272b5e05baaaf3f491
title: Run in Batch Mode (Windows Only)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/data-loader-impl/guides/data-loader/loader-batchmode-intro.md
canonical_url: https://developer.salesforce.com/docs/platform/data-loader-impl/guide/loader-batchmode-intro.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: d494c3352cf4006c443c74bf642e531f6d607527a760ea9a324dcc6f380b24ab
products:
  - Salesforce Platform
---

# Run in Batch Mode (Windows Only)

You can run Data Loader in batch mode from the Windows command line. Batch mode runs a series of Data Loader processes in a certain order using a batch file. You can rerun the same sequence of processes using an executable .bat file.

|Required Editions|
|-----------------|
|Available in: both Salesforce Classic ([not available in all orgs](https://help.salesforce.com/s/articleView?id=xcloud.overview_edition_lex_only.htm&type=5)) and Lightning Experience|
|Available in: **Enterprise**, **Performance**, **Unlimited**, and **Developer** editions|

We recommend that you set the `JAVA_HOME` environment variable to the directory where Zulu OpenJDK is installed. Doing so ensures that you can run Data Loader in batch mode from the command line.

**note:** The Data Loader command-line interface is supported for Windows only.

**note:** If you’re batch mode from the command line with a version earlier than 8.0, upgrade your batch mode interface.

