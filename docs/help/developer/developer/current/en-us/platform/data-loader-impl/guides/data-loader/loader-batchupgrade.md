---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 5db160dc15c92914da904c63e3f24c2f77b30e3960a1c27b77f19cf2ea28bc1f
title: Upgrade Your Batch Mode Interface
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/data-loader-impl/guides/data-loader/loader-batchupgrade.md
canonical_url: https://developer.salesforce.com/docs/platform/data-loader-impl/guide/loader-batchupgrade.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 46910ad176d3a2ff140cdaea394b1c695d068ee863541fe2bbba805526109298
products:
  - Salesforce Platform
---

# Upgrade Your Batch Mode Interface

The batch mode interface in Data Loader versions 8.0 and later aren’t backward-compatible with earlier versions. If you’re using a version earlier than 8.0 to run batch processes, you have these options.

**note:** The Data Loader command-line interface is supported for Windows only.

-   Maintain the old version for batch use

    Do not uninstall your old version of Data Loader. Continue to use that version for batch processes. You can't take advantage of newer features such as database connectivity, but your integrations continue to work. Optionally, install the new version alongside the old version and dedicate the old version solely to batch processes.

-   Generate a new config.properties file from the new GUI

    If you originally generated your config.properties file from the graphical user interface, use the new version to set the same properties and generate a new file. Use this new file with the new batch mode interface.

-   Manually update your config.properties file

    If your old config.properties file was created manually, you must manually update it for the new version. For more information, see [Installed Directories and Files](https://developer.salesforce.com/docs/platform/data-loader-impl/guide/loader-directories.md).


