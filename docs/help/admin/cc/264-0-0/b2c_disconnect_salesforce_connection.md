---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dae3bb9d1ddd5fcf60ce5728cd59b000eaedf29779230e06acbb20a141dae0bc
title: Disconnect Your B2C Commerce Sandbox Instance from Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_disconnect_salesforce_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_disconnect_salesforce_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6b48346569a05357a929ca090deafad7ac3ebe607abb8488e09bbeff124b3a7f
description: When you refresh a Salesforce sandbox that's connected to your B2C Commerce instance, the sandbox org ID changes, and the connection becomes unavailable. Disconnect the instance from the sandbox in Business Manager to remove the broken connection and related configuration. You can then connect the instance to the refreshed sandbox or to a different sandbox.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Disconnect Your B2C Commerce Sandbox Instance from Salesforce

When you refresh a Salesforce sandbox that's connected to your B2C Commerce instance, the sandbox org ID changes, and the connection becomes unavailable. Disconnect the instance from the sandbox in Business Manager to remove the broken connection and related configuration. You can then connect the instance to the refreshed sandbox or to a different sandbox.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

Use this procedure when the Salesforce Connection page shows a connection error after you refresh the connected Salesforce sandbox.

1. In Business Manager, open the App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration**.
2. Go to **Global Preferences** | **Salesforce Connection**.
3. If the connection status is **Connection error**, click **Disconnect from Salesforce**.
    
    If the connection status is **Verifying connection**, refresh the page. If the status doesn't change after a few minutes, contact Salesforce Customer Support.
4. Click **Disconnect**.
    
    The page shows that the disconnection is in progress, which can take up to 2 hours. Refresh the page to update the status. When the status clears, B2C Commerce returns to the [Salesforce Connection page](https://help.salesforce.com/s/articleView?id=cc.b2c_connected_comm_salesforce_connection.htm&release=264.0.0&type=5 "Create a trusted data exchange between your B2C Commerce instance and a Salesforce org. This connection gives you access to agentic and cross-cloud experiences, such as Shopper Agent, Merchant Agent, Shopper Profile Sync, and Shopper Notifications.").

If B2C Commerce can't disconnect from the Salesforce sandbox, click **Try Again**. If you still can't disconnect the instance, contact Salesforce Customer Support.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_important.png)

Important To disconnect a B2C Commerce production instance from a Salesforce production org, contact Salesforce Customer Support.

#### See Also

- [Connect Your B2C Commerce Instance to Salesforce](https://help.salesforce.com/s/articleView?id=cc.b2c_connected_comm_salesforce_connection.htm&release=264.0.0&type=5 "Create a trusted data exchange between your B2C Commerce instance and a Salesforce org. This connection gives you access to agentic and cross-cloud experiences, such as Shopper Agent, Merchant Agent, Shopper Profile Sync, and Shopper Notifications.")