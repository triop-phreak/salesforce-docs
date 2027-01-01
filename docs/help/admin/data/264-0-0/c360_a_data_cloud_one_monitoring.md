---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4e7cce54e9353238f0b3c66b125e2637fbd128501480d647d79d244ecacf8f95
title: Monitor Data 360 Companion Connections
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_cloud_one_monitoring.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_monitoring.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d565e01bd132cc9ef550cac5b9abf8a27e889199c3f80459e83766ad2a034f7d
description: Review the status of Data 360's connections, and check which data spaces are shared with each companion org.
products:
  - Data 360
release: "264"
---
# Monitor Data 360 Companion Connections

Review the status of Data 360's connections, and check which data spaces are shared with each companion org.

1. Go to **Data Cloud Setup**.
2. Select **Data Cloud One**.
3. On the Data Cloud One Companion Connections page, select **Companion Connections**.
4. To check which data spaces are shared, click the connection name.
5. To identify your home org, click **Home Org Details**.

- **[Data Cloud One Companion Connection Statuses](https://help.salesforce.com/s/articleView?id=data.c360_a_companion_connection_statuses.htm&release=264.0.0&type=5)**  
    These statuses indicate how companion connections are functioning.
- **[Version Mismatch Errors in Data Cloud One Orgs](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_version_mismatch.htm&release=264.0.0&type=5)**  
    Data Cloud One supports mixed versions between home and companion orgs, but version mismatches can cause temporary metadata syncing delays in some circumstances. Metadata syncing between a home org and its companion org can be delayed when an object's schema changes between minor Salesforce versions. You can continue using all previously synced metadata even when syncing is in a temporary error state. Version mismatch errors resolve themselves as soon as both orgs upgrade to the same version.