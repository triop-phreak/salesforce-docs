---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b360bd4f8b6a134c47dbe1144ce84814cfff75964312ce0dc20d75e9da667e1a
title: Connect Your B2C Commerce Instance to Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_connected_comm_salesforce_connection.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_connected_comm_salesforce_connection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e2a8823f3c09d9629373d11f77ac845054d34071b1e5f47a01c89b1cef6826cc
description: Create a trusted data exchange between your B2C Commerce instance and a Salesforce org. This connection gives you access to agentic and cross-cloud experiences, such as Shopper Agent, Merchant Agent, Shopper Profile Sync, and Shopper Notifications.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Connect Your B2C Commerce Instance to Salesforce

Create a trusted data exchange between your B2C Commerce instance and a Salesforce org. This connection gives you access to agentic and cross-cloud experiences, such as Shopper Agent, Merchant Agent, Shopper Profile Sync, and Shopper Notifications.

Connecting B2C Commerce to a Salesforce org requires an Enterprise or Unlimited edition Salesforce org. To log in to the B2C Commerce instance, you need the Business Manager Administrator role. Authorizing the connection in the Salesforce org requires the System Administrator profile, or a profile or permission set with equivalent access, in that org.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

The B2C Commerce instance has a one-to-one relationship with the Salesforce org. A B2C Commerce production instance pairs with a Salesforce production org. All other B2C Commerce instances pair with Salesforce sandbox orgs as listed in the table.

 
| B2C Commerce Instance Environment | Salesforce Org Type |
| --- | --- |
| Any Production | Any Production |
| Any Nonproduction | Any Sandbox |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note To keep the sandbox active, set the time-to-live (TTL) to 0 hours. If the TTL value is greater than 0 hours, the sandbox is deleted when it reaches the TTL value. See [Time-to-Live (TTL) for On-Demand Sandboxes](https://developer.salesforce.com/docs/commerce/b2c-commerce/guide/b2c-developer-sandboxes.html#time-to-live-ttl-for-on-demand-sandboxes).

1. In the navigation sidebar, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Global Preferences** | **Salesforce Connection**.
2. Click **Connect**.
    
    If you’re logged in to a B2C Commerce sandbox instance, a Salesforce sandbox login page appears. If you’re logged in to a B2C Commerce production instance, a Salesforce production login page appears.
3. Log in to Salesforce with the credentials for the org you're connecting to.
    
    Use the credentials that match the paired org type shown in the earlier table. If you connect your B2C Commerce development or on-demand sandbox instance to a Salesforce sandbox org, enter your Salesforce sandbox credentials rather than your Salesforce production credentials. A Salesforce sandbox org's login URL differs from a production org's URL and can include a custom domain, so confirm you're on the correct login page.
    
    If the login page prompts for your email address instead of your username (now the default login experience), use the environment-type dropdown in the upper-right corner of the page to select the correct environment before you log in.
    
    If your Salesforce org and B2C Commerce instance are in different regions, or B2C Commerce can't verify the region, an advisory message appears. Review the message and verify that your configuration meets privacy and data requirements.
4. When prompted, click **Allow** to authorize the connection.
    
    After connecting, the [Trust and Compliance Documentation](https://www.salesforce.com/company/legal/trust-and-compliance-documentation/) applicable to that Salesforce service applies. For assistance, contact Salesforce Customer Support.

After the connection is successful, the connection information appears on the Salesforce Connection page.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_warning.png)

Warning To prevent issues with your connection, avoid refreshing the connected Salesforce sandbox org. If you do refresh the sandbox org and issues occur, contact Salesforce Customer Support to help repair the connection.

![Salesforce Connection page showing an active Salesforce connection.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_connected_comm_salesforce_connection.png)

#### See Also

- [Disconnect Your B2C Commerce Sandbox Instance from Salesforce](https://help.salesforce.com/s/articleView?id=cc.b2c_disconnect_salesforce_connection.htm&release=264.0.0&type=5 "When you refresh a Salesforce sandbox that's connected to your B2C Commerce instance, the sandbox org ID changes, and the connection becomes unavailable. Disconnect the instance from the sandbox in Business Manager to remove the broken connection and related configuration. You can then connect the instance to the refreshed sandbox or to a different sandbox.")