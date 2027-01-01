---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 429f02b8f0ae5206829f8ab6ece2349097085d163f773c0e7dad0ee1bb7bfdf5
title: Create a Sendable Data Extension for Transactional Reconciliation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_es_create_sendable_data_extension_transactional_reconciliation.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_es_create_sendable_data_extension_transactional_reconciliation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f4c06426c883b8fee257e58c0075807cae3736b3e9ec19efa45f2ac6b2a8952
description: Create a sendable data extension that uses the Sendable_Reconcilable_Data_Extension template to use Transactional Reconciliation.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Create a Sendable Data Extension for Transactional Reconciliation

Create a sendable data extension that uses the Sendable\_Reconcilable\_Data\_Extension template to use Transactional Reconciliation.

Follow these steps to create a reconciliation-ready data extension:

1. In Email Studio, go to **Subscribers** > **Data Extensions**.
2. Select **Create**.
3. Select **Standard Data Extension**.
4. Select **Create from Template**.
5. Select **Sendable\_Reconcilable\_Data\_Extension** and click **OK**.
6. Click **Next**.
7. Review the retention policy and click **Next**.
8. Verify that **SubscriberKey** and **MessageKey** appear as required fields.
    
    Although this field appears required in the UI, the system generates a key at send time if you leave it blank.
9. Add any additional fields needed for your data model.
10. Click **Create**.