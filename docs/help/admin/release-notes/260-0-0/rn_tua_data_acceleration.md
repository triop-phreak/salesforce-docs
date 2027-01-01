---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e16e60711aff25feef36343d63775da9d4a42611165e6ed00e62d5b85d468936
title: Boost Query Performance for External Data with Data Acceleration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_tua_data_acceleration.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tua_data_acceleration.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41e641c914b6f5c240e52ed774e7cc39ce8dd72e48585b50a4a230ea5bdde50f
description: Improve the speed and reliability of external Data Lake Objects by using data caching to store frequently accessed information. Data acceleration acts as a high-speed local accelerator for federated data, copying it into a temporary cache to process it with minimal latency. Select between full or incremental refreshes to keep your data current and ready for high-demand querying.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Boost Query Performance for External Data with Data Acceleration

Improve the speed and reliability of external Data Lake Objects by using data caching to store frequently accessed information. Data acceleration acts as a high-speed local accelerator for federated data, copying it into a temporary cache to process it with minimal latency. Select between full or incremental refreshes to keep your data current and ready for high-demand querying.

**Where:** This change applies to Tableau Next in Enterprise, Performance, and Unlimited editions.

**How:** Open an existing Data Connection in your workspace then select the source data to update. Click **Create Data Lake Object**.

![Selecting Create Data Lake Object.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_tua_data_acceleration.png)

Click **Edit** to turn on acceleration. To cache data, select Full Refresh and select how often by using the **Frequency** menu.

For an incremental refresh, select a date field in the Record Modified Field and frequency. Click **Refresh data now** to start accelerating data. When you’re finished, click **Update Acceleration**.

![Scheduling a full refresh.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/analytics/rn_tua_data_acceleration_2.png)

#### See Also

- [_Salesforce Help_: Enabling Acceleration for Data Connections](https://help.salesforce.com/s/articleView?id=analytics.tua_data_enable_acceleration.htm&language=en_US)