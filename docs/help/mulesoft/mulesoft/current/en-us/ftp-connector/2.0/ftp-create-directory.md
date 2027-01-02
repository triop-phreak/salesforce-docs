---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: b76da0f9ec543a09d47e8035916d9bab15b1702a49d5400d65c2ea5f3b79aecb
title: Create a Directory Using FTP Connector Example
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/ftp-connector/2.0/ftp-create-directory.md
canonical_url: https://docs.mulesoft.com/ftp-connector/2.0/ftp-create-directory
source_site: docs.mulesoft.com
content_type: documentation
content_hash: f6baa83ecec75c523555d6a5a1fe019fc68b9910b5366e0e9ae057226b8aa665
description: MuleSoft Documentation Site
products:
  - FTP Connector
release: "2.0"
latest: false
---
---
product: FTP Connector
version: 2.0
---

# Create a Directory Using FTP Connector Example

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for FTP (FTP Connector) provides a **Create directory** operation that enables
you to create a directory of a given name.

If the reason for creating the directory is to immediately write, copy, or move content to the
directory, then use the **Write**, **Copy**, or **Move** operations with the **Create parent
directories** field set to **TRUE**.

## Configure the Create Directory Operation in Studio

To add and configure the **Create directory** operation in Studio, follow these steps:

1.  In the **Mule Palette** view, search for `ftp` and select the **Create directory** operation.

2.  Drag the **Create directory** operation onto the Studio canvas.

3.  In the **General** tab of the operation configuration screen, click the plus sign (**+**) next
    to the **Connector configuration** field to access the global element configuration fields.

4.  Specify the connection information and click **OK**.

5.  Set **Directory path** to the new directory’s path name, for example, `~/newFolder`.

![Create directory operation configuration in Studio](/mulesoft/current/en-us/ftp-connector/2.0/_images/ftp-create-directory-operation.png)

In the **Configuration XML** editor, the `<ftp:create-directory>` configuration looks like this:

```xml
<ftp:create-directory doc:name="Create directory"  config-ref="FTP_Config" directoryPath="~/newFolder"/>
```

## See Also

- [FTP Connector Examples](https://docs.mulesoft.com/ftp-connector/2.0/ftp-examples)

- [Salesforce Help](https://help.salesforce.com)
