---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 16666e6b3312cf0ff3b524d6c81f4d89f9dbb23d1cf2081b46bab47b5eed8dfe
title: Create a Directory Using SFTP Connector Example
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/sftp-connector/2.7/sftp-create-directory.md
canonical_url: https://docs.mulesoft.com/sftp-connector/2.7/sftp-create-directory
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 567bba173a9ba147e1ed0792667c555a1d98f065dbf4e8c85d4a75c9b3019d0c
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

# Create a Directory Using SFTP Connector Example

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Anypoint Connector for SFTP (SFTP Connector) provides a **Create directory** operation that enables
you to create a directory of a given name.

If the reason for creating the directory is to immediately write, copy, or move content to the
directory, then use the **Write**, **Copy**, or **Move** operations with the **Create parent
directories** field set to **TRUE**.

## Configure the Create Directory Operation in Studio

To add and configure the **Create directory** operation in Studio, follow these steps:

1.  In the **Mule Palette** view, search for `sftp` and select the **Create directory** operation.

2.  Drag the **Create directory** operation onto the Studio canvas.

3.  In the **General** tab of the operation configuration screen, click the plus sign (**+**) next
    to the **Connector configuration** field to access the global element configuration fields.

4.  Specify the connection information and click **OK**.

5.  Set the **Directory path** field to the new directory’s path name, for example, `~/newFolder`.

The following screenshot shows the **Create directory** operation configuration:

![Create directory operation configuration in Studio](/mulesoft/current/en-us/sftp-connector/2.7/_images/sftp-create-directory-operation.png)

Figure 1. Create directory operation configuration

In the XML editor, the `<sftp:create-directory>` configuration looks like this:

```xml
<sftp:create-directory doc:name="Create directory"  config-ref="SFTP_Config" directoryPath="~/newFolder"/>
```

## See Also

- [SFTP Connector Examples](https://docs.mulesoft.com/sftp-connector/2.7/sftp-examples)

- [Salesforce Help](https://help.salesforce.com)
