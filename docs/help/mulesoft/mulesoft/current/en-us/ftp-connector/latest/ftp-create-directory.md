---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 73935c09e1b1d853ea7ca6b7bd4401b9a093c2e45aab63a01ffb22221783a847
title: Create a Directory Using FTP Connector Example
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/ftp-connector/latest/ftp-create-directory.md
canonical_url: https://docs.mulesoft.com/ftp-connector/latest/ftp-create-directory
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 5b5c72ac2ee34713ec1137626663ba30a04e5d50179bba6d14b1125131efa20a
description: MuleSoft Documentation Site
products:
  - FTP Connector
release: "3.0"
latest: true
---
---
product: FTP Connector
version: 3.0
is-latest-version: true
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

![Create directory operation configuration in Studio](/mulesoft/current/en-us/ftp-connector/latest/_images/ftp-create-directory-operation.png)

In the **Configuration XML** editor, the `<ftp:create-directory>` configuration looks like this:

```xml
<ftp:create-directory doc:name="Create directory"  config-ref="FTP_Config" directoryPath="~/newFolder"/>
```

## See Also

- [FTP Connector Examples](https://docs.mulesoft.com/ftp-connector/latest/ftp-examples)

- [Salesforce Help](https://help.salesforce.com)
