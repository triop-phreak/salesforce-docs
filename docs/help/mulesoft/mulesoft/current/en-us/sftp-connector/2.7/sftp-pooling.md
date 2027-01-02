---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: dd857883fb6233378a7da1c4be7ec8b6d36dc773f80c59d08594592f6d38634e
title: Disable Pooling in the SFTP Connector Configuration
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/sftp-connector/2.7/sftp-pooling.md
canonical_url: https://docs.mulesoft.com/sftp-connector/2.7/sftp-pooling
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 0441280a159a43dd1d3b15971e060cbed513ea857ca5615f4ee04c3e1b66ea38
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

# Disable Pooling in the SFTP Connector Configuration

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

Disable connection pooling in the Anypoint Connector for SFTP (SFTP Connector) configuration to make
sure no connection is active if there is nothing to transfer.

1.  In Studio, navigate to the **Global Elements** tab.

2.  Select the **SFTP Connector** config.

3.  Click **Edit**.

4.  In the Global Elements properties tab, click the **Advanced** tab.

5.  Set **Pooling profile** to **Edit inline**.

6.  Set the values of **Max active**, **Max idle**, and **Max wait** to `0` to ensure that no
    connection is active if there is nothing to transfer.

![SFTP Connection pooling configuration in Studio](/mulesoft/current/en-us/sftp-connector/2.7/_images/sftp-pooling.png)

## See Also

- [SFTP Connector Examples](https://docs.mulesoft.com/sftp-connector/2.7/sftp-examples)

- [Salesforce Help](https://help.salesforce.com)
