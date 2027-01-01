---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 062f57db368fe77defc857e048de579b9ab92a0365e5721b489317678fa18274
title: Verify Certificates of Disposal and Finalize Disposal Orders
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_asset_mgmt_dispose_finalize.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_asset_mgmt_dispose_finalize.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 46a143fbea5af0c1cf8da13fcdd90c20582c6998d9675a51433a3175a033ec2d
description: Attach vendor-provided proof of destruction to a disposal order to finalize asset disposal. Verification stops financial depreciation on retired hardware and triggers compliance notifications.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Verify Certificates of Disposal and Finalize Disposal Orders

Attach vendor-provided proof of destruction to a disposal order to finalize asset disposal. Verification stops financial depreciation on retired hardware and triggers compliance notifications.

**System Automation**

Adding an asset creates a disposal order line item and sets asset status to **Pending Disposal**. The system automatically generates a Product Item Transaction (PIT) record linked to the Asset Activity, with a Consumed transaction type and a quantity adjustment of -1.

1. Open the target disposal order record.
2. In the **Quick Actions** panel, select **New Certificate**.
3. Enter certificate details, including **Certificate Name**, **Issued Date**, and **Disposal Method**.
4. Select **Save**.
5. On the certificate record, select **Select Assets**, select the assets to dispose, and select **Save**.
6. Select **Edit**, set File Review Status to **Verified**, select **Final Certificate**, and save changes.

**Automated Notifications and Lifecycle Sync**

- When disposal order status changes to **Disposed**, the system notifies the Disposal Order Requester and Disposal Coordinator.
- When linked asset status changes to **Retired**, the system notifies the Asset Manager and CI Owner.
- The system automatically updates the linked Configuration Item (CI) operational status to **Decommissioned**.