---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2297407e92662a9f3e3a20c6d0cac78fcef2f8a67c426a7c60b2636196b2295c
title: Migrate a B2B Store Configuration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_migrate_store.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_migrate_store.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7327ce3755aac8c179f108290cbd9436d15f652206928b81a95b8660af4158bc
description: After you configure your store, you can migrate its configuration to a new environment, for example, from sandbox to production, by creating a change set. The change set includes the store’s metadata, such as descriptions, localization, pricing, and search settings.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Migrate a B2B Store Configuration

After you configure your store, you can migrate its configuration to a new environment, for example, from sandbox to production, by creating a change set. The change set includes the store’s metadata, such as descriptions, localization, pricing, and search settings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-commerce-comm-264-0-0-production-enus/fa660a05-e477-46db-948b-d752c8e48b3f/images/icon_note.png)

Note Sending a change set between two orgs requires a deployment connection. You can send sets only between orgs that are affiliated with a production org. For example, a production org and a sandbox, or two sandboxes created from the same org, can send or receive change sets. For more information, see [Deployment Connections for Change Sets](https://help.salesforce.com/s/articleView?id=platform.changesets_about_connection.htm&type=5&language=en_US).

1. Export the store that you want to migrate.
    1. In the navigation sidebar, select a store from the **Store** dropdown.
    2. Select **Settings** | **Store**.
    3. In the Store Migration section, under Export Store Configuration, click **Export**.
2. Create an outbound change set.
    1. In Setup, in the Quick Find box, enter change sets, and select **Outbound Change Sets**.
    2. Click **Continue**, and then click **New**.
    3. Add a name and description for your change set, and click **Save**.
    4. Under Change Set Components, click **Add**.
    5. For Component Type, select **Site.com**.
    6. Select the store that you want to migrate, and click **Add to Change Set**.
    7. Click **Add**, and for Component Type, select **Store Configuration**.
    8. Make sure that your store is still selected, and click **Add Change Set**.
3. Apply the store configuration to a new environment.
    1. Go to the environment where you want to migrate the store configuration.
    2. In Setup, navigate back to Change Sets, and select **Inbound Change Sets**.
    3. Click **Continue**, select the change set that you created, and click **Deploy**.
    4. Navigate to the Commerce app navigation menu and select a store from the **Store** dropdown.
    5. Select **Settings** | **Store**.
    6. Under Apply Store Configuration, click **Apply**.
    7. Select the store configuration, and click **Apply**.

#### See Also

- [Store Management](https://help.salesforce.com/s/articleView?id=commerce.comm_manage_stores.htm&release=264.0.0&type=5 "Manage stores more efficiently using workspaces. Expand the reach of your store by enhancing language and currency support. Create and manage promotions to increase buyer incentive. Migrate store configurations, create custom reports, and manage existing integrations. Set up the emails that shoppers and buyers receive when they place an order, and what they see when your site isn’t available. Review the steps required to use Omnichannel Inventory with B2B stores.")