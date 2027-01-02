---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6229c2b082996322728b82e1fddac09780dbcb1446494158a4c2147d37f28259
title: View the Data Loader Log File
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/data-loader-impl/guides/data-loader/loader-troubleshooting.md
canonical_url: https://developer.salesforce.com/docs/platform/data-loader-impl/guide/loader-troubleshooting.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 50b79511c9514544d541e2348e8dce20c805a628b296c8df13c7abd47434122a
products:
  - Salesforce Platform
---

# View the Data Loader Log File

If you need to investigate a problem with Data Loader, or if requested by Salesforce Customer Support, you can access log files that track the operations and network connections made by Data Loader.

-   The log file, sdl.log, contains a detailed chronological list of Data Loader log entries. Log entries marked “INFO” are procedural items, such as logging in to and out of Salesforce. Log entries marked “ERROR” are problems such as a submitted record missing a required field. The log file can be opened with commonly available text editor programs, such as Microsoft Notepad.

-   If you are using Data Loader for Windows, view the log file by entering `%TEMP%\sdl.log` in either the Run dialog or the Windows Explorer address bar.

-   If you are using Data Loader for Mac OSX, view the log file by opening the terminal and entering `open $TMPDIR/sdl.log`.

-   If you are having login issues from the UI, you need to obtain a new security token.


