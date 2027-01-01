---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b41b7f7673386372006a9983350cd08ccf6bfd573c5f3fc14812664b3e24278d
title: Lightning Sync Connection Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_admin_security_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_security_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 474b4449897c8a6d05966ecdaebcb6146dcc0ee42069a037a8d2a465ba922e22
description: Salesforce takes your data security seriously. Lightning Sync leverages standard Salesforce security measures when establishing a connection with your email service.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Lightning Sync Connection Security

Salesforce takes your data security seriously. Lightning Sync leverages standard Salesforce security measures when establishing a connection with your email service.

Lightning Sync establishes a connection with your email service when you set up the product. When establishing a connection, Salesforce verifies the authenticity of your Microsoft or Google service with a security certificate that meets our certificate standards.

- Microsoft® Office 365® and Google G Suite automatically provide certificates that comply.
- Microsoft Exchange 2019, 2016, and 2013 customers are required to configure a certificate signed by one of the [Salesforce-Approved certificate authorities](https://registration.my.salesforce.com/cacerts.jsp).

After the connection is established, Lightning Sync transfers contact and event data between servers. Individual users aren’t required to log in to sync.

To avoid the possibility of interception, Salesforce uses TLS technology to protect transferred data. Upon authorization of each transaction, Salesforce requires the TLS configuration from the data received to meet Salesforce TLS security requirements before granting access.

#### See Also

- [Prepare Your Microsoft Exchange Server for Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.productivity_sync_exchange_admin_exchange_server_permission.htm&release=264.0.0&type=5 "To set up Lightning Sync using the service account connection method, enable these settings on your Microsoft® Exchange server: Exchange Web Services, Exchange Autodiscover Service, and Basic or NTLM authentication.")