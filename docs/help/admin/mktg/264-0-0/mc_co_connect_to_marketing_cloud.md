---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 889a8734dc4a8c3c4c1646edf7e0d7066c9578cf88dc6b5d7b7d64b7237b5e34
title: Connect to Marketing Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_connect_to_marketing_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_connect_to_marketing_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 02faa662cf61d4a31bdde6703287bdd28b211e245891bd33b16f075798c89c4d
description: The Sales or Service Cloud admin connects the Sales or Service Cloud account with the Marketing Cloud Engagement account using the Marketing Cloud API user credentials. This task completes the account-level connection for Marketing Cloud Connect.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Connect to Marketing Cloud

The Sales or Service Cloud admin connects the Sales or Service Cloud account with the Marketing Cloud Engagement account using the Marketing Cloud API user credentials. This task completes the account-level connection for Marketing Cloud Connect.

1. In Sales or Service Cloud, go to the Marketing Cloud tab.
2. Click **Show Advanced Settings**.
3. Enable Tenant-Specific OAuth Endpoints.
    
    When you enableTenant-Specific OAuth Endpoints, your Marketing Cloud Connector Settings are removed. If you’re reintegrating, record your settings before enablement.
4. Enter the Marketing Cloud API user credentials.
5. To connect the accounts, click **Connect**.

You can now manage Marketing Cloud Connect settings and test the connection to complete the setup.

![Configure CRM - Step 6](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_cross-cloud_products-264-0-0-production-enus/8852ecc0-e5f9-4fee-a250-7927a854163e/mc_cross-cloud_products/images/connect---3-6-configure-crm.png)