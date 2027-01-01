---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6567c5767d2ddacc776f3bbbc0e9dd2fd2641f16a8115cfacca105f237c62eec
title: Lightning Sync Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/lightning_sync_admin_security_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_security_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ab11050523495585dcacfa0f0c7ebca8a11cbcf08f6beebdf8b888f966dbe8d
description: Lightning Sync is designed to sync contacts and events simply and securely between Salesforce and your Microsoft or Google email service. Learn about how that design impacts how data flow between systems and the configurations requirements you must meet to setup the product.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Lightning Sync Security

Lightning Sync is designed to sync contacts and events simply and securely between Salesforce and your Microsoft or Google email service. Learn about how that design impacts how data flow between systems and the configurations requirements you must meet to setup the product.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to sync records from: Salesforce Classic, Lightning Experience, and the Salesforce mobile app</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available to set up from: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud, Service Cloud, and Lightning Platform</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_productivity-264-0-0-production-enus/4952f931-49d2-4096-ba99-463feb3975e6/images/icon_important.png)

Important

Starting in Winter ‘21, [Lightning Sync isn’t available](https://help.salesforce.com/apex/HTViewSolution?urlname=Lightning-Sync-End-of-Sale&language=en_US) to new Salesforce customers. Use Einstein Activity Capture to sync events, contacts, and emails between your connected account and Salesforce.

If you have Lightning Sync, use the [migration tool](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_move_parent.htm&type=5&language=en_US) to move to [Einstein Activity Capture](https://help.salesforce.com/articleView?id=einstein_sales_aac.htm&language=en_US) before Lightning Sync retires on January 28, 2028. Before you migrate, review [Compare Einstein Activity Capture and Lightning Sync](https://help.salesforce.com/s/articleView?id=sales.email_integration_admin_eac_vs_lightning_sync.htm&language=en_US) to understand what to expect when you migrate.

If your org is exempt from migration because of a licensing issue or if your org doesn’t support Einstein Activity Capture, you won’t see the migration tool in Lightning Sync.

- **[Lightning Sync Design and Data Flow](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_security_design_data.htm&release=264.0.0&type=5)**  
    Lightning Sync is designed to simplify the data flow between Salesforce and your email service.
- **[Lightning Sync Connection Security](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_security_connection.htm&release=264.0.0&type=5)**  
    Salesforce takes your data security seriously. Lightning Sync leverages standard Salesforce security measures when establishing a connection with your email service.
- **[Security Measures Specific to Your Connection Method](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_security_connection_specific.htm&release=264.0.0&type=5)**  
    When you prepare your email service to connect with Salesforce, you create touchpoints in which the systems connect to sync data. Lightning Sync provides several methods for connecting systems. The security measures and other benefits that impact you depend on which connection method you select when you set up the product. See which connection methods are available to you based on the email service that you’re using. Then learn about the security measures that impact that connection method.
- **[Lightning Sync Transactions](https://help.salesforce.com/s/articleView?id=sales.lightning_sync_admin_security_transactions.htm&release=264.0.0&type=5)**  
    Review the transactions made by Lightning Sync in response to the work your users complete in Salesforce, and the order in which they occur.