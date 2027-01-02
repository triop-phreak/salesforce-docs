---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b556efdf432e654d8747f021eab9949b28a66e3a85e903b2444335d076411dd2
title: Run Individual Batch Processes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/data-loader-impl/guides/data-loader/loader-runprocess.md
canonical_url: https://developer.salesforce.com/docs/platform/data-loader-impl/guide/loader-runprocess.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c14cddc9b37bf48489d3a6fbf4ab91661acc1e2c597b1c34fbc2b367a6f7f89f
products:
  - Salesforce Platform
---

# Run Individual Batch Processes

You can run one batch process at a time.

To start an individual batch process, use \bin\process.bat. The command-line requires the following parameters.

-   Configuration directory—The default is \conf.

    To use an alternate directory, create a directory and add these files to it.

    -   If your process is not interactive, copy process-conf.xml from \samples\conf.
    -   If your process requires database connectivity, copy database-conf.xml from \samples\conf.
    -   Copy config.properties from \conf.
-   Process name—The name of the ProcessRunner bean from \samples\conf\process-conf.xml.

Process Example

```nolang
process ../conf accountMasterProcess
```

**note:** To view tips and instructions, add `-help` to the command contained in process.bat.

**note:** You can configure external process launchers, such as the Windows XP Scheduled Task Wizard, to run processes on a schedule.

