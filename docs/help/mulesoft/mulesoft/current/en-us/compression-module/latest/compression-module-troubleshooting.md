---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: c98ca8a1341af1634f162a294965cfdf814789f45b8266d53a1d281838867fd8
title: Troubleshooting Compression Module
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/compression-module/latest/compression-module-troubleshooting.md
canonical_url: https://docs.mulesoft.com/compression-module/latest/compression-module-troubleshooting
source_site: docs.mulesoft.com
content_type: documentation
content_hash: e04f0fa1df9533df28be08462bbdcf24e269d2cbf4c9088da7663f904eed0a91
description: MuleSoft Documentation Site
products:
  - Compression Module
release: "2.2"
latest: true
---
---
product: Compression Module
version: 2.2
is-latest-version: true
---

# Troubleshooting Compression Module

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

To troubleshoot Compression module, become familiar with the information about enabling verbose
logging and interpreting commonly thrown messages.

## Enable Verbose Logging

To get a better understanding of why an application’s interaction with the Compression module is
failing, temporarily enable verbose logging for the module.

Remember to always disable the enhanced verbosity after troubleshooting, because it affects your
Mule application performance.

To enable verbose logging in the configuration file:

1.  Access Anypoint Studio and navigate to the **Package Explorer** view.

2.  Open your application’s project name.

3.  Open the `src/main/resources` path folder.

4.  Open the `log4j2.xml` file inside the folder.

5.  Add an `<AsyncLogger>` tag inside the `<Loggers>` tag:

    ```xml
    			<Loggers>
    				...
    				<AsyncLogger name="org.mule.extension.compression" level="DEBUG"/>
    				<AsyncLogger name="org.apache.commons.compress" level="DEBUG"/>
    				...
    			</Loggers>
    ```

6.  Save your application changes.

7.  Click the project name in **Package Explorer** and then click **Run** > **Run As** > **Mule
    Application**.

## Understand Common Throws

Here is a list of common throw messages and how to interpret them:

- COMPRESSION:COULD\_NOT\_COMPRESS

An error occurred while trying to compress content.

- COMPRESSION:COULD\_NOT\_DECOMPRESS

An error occurred while trying to decompress content.

- COMPRESSION:INVALID\_ARCHIVE

The content to decompress is an invalid archive.

- COMPRESSION:TOO\_MANY\_ENTRIES

When an archive with multiple entries passes to the **Decompress** operation, the module is unable
to choose only one entry.

## See Also

- [Compression Module Reference](https://docs.mulesoft.com/compression-module/latest/compression-documentation)

- [Salesforce Help](https://help.salesforce.com)

- [Known Issues](https://help.salesforce.com/s/issues)
