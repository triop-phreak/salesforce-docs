---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 457adfa011ba8fbce8096bbce0ae3a23b7c731b0179831233c70ecf0c62d97b0
title: Disable Pooling in the FTP Connector Configuration
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/ftp-connector/2.0/ftp-pooling.md
canonical_url: https://docs.mulesoft.com/ftp-connector/2.0/ftp-pooling
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 59b9fa1cd7e3aa3a972e381dca33ffba36fa3401f4e66b741dd0adb8c7518058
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

# Disable Pooling in the FTP Connector Configuration

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Disable connection pooling in the Anypoint Connector for FTP (FTP Connector) configuration to ensure
no connection is active if there is nothing to transfer.

1.  In Studio, navigate to the **Global Elements** tab.

2.  Click **Create**.

3.  Type `ftp`.

4.  Select **FTP Connector**.

5.  Click **OK**.

6.  In the **Global Elements** properties tab, click the **Advanced** tab.

7.  Set **Pooling profile** to **Edit inline**.

8.  Set the values of **Max active**, **Max idle**, and **Max wait** to `0` to ensure that no
    connection is active if there is nothing to transfer.

## See Also

- [FTP Connector Examples](https://docs.mulesoft.com/ftp-connector/2.0/ftp-examples)

- [Salesforce Help](https://help.salesforce.com)
