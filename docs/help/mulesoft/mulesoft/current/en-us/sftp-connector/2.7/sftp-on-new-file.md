---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 61752b67a8dc1fc5512903cc85c9e4a309bb34538ca56d4d1003a02d6ddf4c61
title: Trigger a Flow When a New File Is Created or Modified Example
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/sftp-connector/2.7/sftp-on-new-file.md
canonical_url: https://docs.mulesoft.com/sftp-connector/2.7/sftp-on-new-file
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 6f350942985da0423a176056743c8e52a0217235fdc18eae1c80f8d30ecd3c40
description: MuleSoft Documentation Site
products:
  - SFTP Connector
release: "2.7"
latest: false
---
---
product: SFTP Connector
version: 2.7
---

# Trigger a Flow When a New File Is Created or Modified Example

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connectors for File, FTP, and SFTP provide an **On New or Updated File** operation that
polls a directory for files that have been created or updated. A message is generated for each file
that is found.

The following strategies determine that a file is new:

- Set the **Auto delete** field to **True** to delete each file after it is processed, which causes
  all files obtained in the next poll to be considered new.

- Set the **Move to directory** field to move each file to a different directory after it is
  processed, which achieves the same effect as **Auto delete** but without erasing the file.

- Set the **Watermark** field to pick only files that have been created or updated after the last
  poll was executed.

You can also use a matcher for additional filtering of files.

## Configure the On New or Updated File Operation in Studio

To add and configure the **On New or Updated File** operation in Studio, follow these steps:

1.  In the **Mule Palette** view, search for `sftp` and select the **On New or Updated File**
    operation.

2.  Drag the **On New or Updated File** operation onto the Studio canvas.

3.  In the **General** tab of the operation configuration screen, click the plus sign (**+**) next
    to the **Connector configuration** field to access the global element configuration fields.

4.  Specify the connection information and click **OK**.

5.  Set the **Directory** field to the directory path on which pooled files are contained, for
    example, `test-data/in`.

6.  Set the **Auto delete** field to **True**.

7.  Select the **Watermark** field to enable watermarking.

![On New or Updated File operation configuration in Studio](/mulesoft/current/en-us/sftp-connector/2.7/_images/sftp-newupdated-operation.png)

In the **Configuration XML** editor, the `<sftp:listener>` configuration looks like this:

```xml
<flow name="onNewFile">
    <sftp:listener config-ref="file" directory="test-data/in" autoDelete="true" watermarkEnabled="true">
      <scheduling-strategy>
        <fixed-frequency frequency="1000"/>
      </scheduling-strategy>
    </sftp:listener>

    <flow-ref name="processFile" />
</flow>
```

## See Also

- [SFTP Connector Examples](https://docs.mulesoft.com/sftp-connector/2.7/sftp-examples)

- [Salesforce Help](https://help.salesforce.com)
