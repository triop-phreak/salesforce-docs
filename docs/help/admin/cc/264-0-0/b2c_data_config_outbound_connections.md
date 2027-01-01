---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8feb565372a74456f1ff26be133a1d0256e46dca01f4f6f286c969a2e7600d7d
title: Configure an Outbound Connections Allowlist in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_config_outbound_connections.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_config_outbound_connections.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2418b01445b73f6cbf12b2b84fd59c945af9445b8aefef2bd60f1e68c4b94e0c
description: Any URL that is already configured in service credentials is automatically added to your allowlist. Follow this process to configure new endpoints and add them to your allowlist.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Configure an Outbound Connections Allowlist in B2C Commerce

Any URL that is already configured in service credentials is automatically added to your allowlist. Follow this process to configure new endpoints and add them to your allowlist.

1. Contact Salesforce Customer Support, and request a firewall rule. Include up to five IP: Port combinations in your request.
    
    For example, a request contains these details.
    
    - IP: Port combination: 35.221.89.15: port 20112, 35.221.89.15: port 20122, 35.221.89.15: port 20132
    - POD: POD164
    - Group ID: bchg
    - Realm: Fun.ap02
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note It takes 3-5 business days for a firewall rule to be reviewed and added to your allowlist.
2. In Business Manager, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Operations** | **Services** | **Outbound Connections**.
3. Under Configure New Endpoint, enter the scheme or protocol, hostname, and (optional) port of your allowed connection, and click **Allow**. For example, enter `https://example.com`
    
    ![Outbound Connections](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_outbound_connections.png)
4. To permit connections to endpoints that are explicitly listed, select **Enforce Allowlist**, and click **Apply**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)
    
    Note If this option isn't selected, the system generates warning logs for connections made to unlisted endpoints.
5. Confirm your selection.
6. To verify automatically allowed endpoints defined in service credentials or email settings, verify the endpoints under Automatically Allowed Endpoints.

#### See Also

- [Outbound Connections Allowlist in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_data_outbound_connections.htm&release=264.0.0&type=5 "Connections from B2C Commerce to an external cloud provider over a private internet are referred to as outbound connections. To ensure the security and integrity of your B2C Commerce realm, Salesforce Customer Support approves all outbound connections. To control which destinations your data can be sent to, add new endpoints to your outbound connections allowlist. Send data from B2C Commerce to any of the endpoints on the allowlist, including third party providers such as Secure File Transfer Protocol (SFTP), FTP, WebDAV, and HTTP and HTTPS.")
- [Configure Service Credentials for the Near Real-Time Connected App](https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_near_real_time_configure_service_credentials.htm&release=264.0.0&type=5 "After you install the B2C Commerce data kit and create a connected app, you configure service credentials for the app in Business Manager.")