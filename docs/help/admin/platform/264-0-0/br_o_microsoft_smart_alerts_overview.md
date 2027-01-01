---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7616ee3feb460ab62399ceff0161a4115572d826e5f0a40edc08243ba5999984
title: Smart Alerts for Dynamics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/br_o_microsoft_smart_alerts_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.br_o_microsoft_smart_alerts_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8fde1136bb990547909fd964fec0690fdf7c02e22ed26f587ef577b190d9b5c9
description: Backup & Recover Smart Alerts tell you about critical changes to your Microsoft Dynamics SaaS data and metadata, such as deletions and corruptions. Configure alerts that align with your company's priorities and compliance requirements to reduce false positives and enhance data management.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Smart Alerts for Dynamics

Backup & Recover Smart Alerts tell you about critical changes to your Microsoft Dynamics SaaS data and metadata, such as deletions and corruptions. Configure alerts that align with your company's priorities and compliance requirements to reduce false positives and enhance data management.

## How to Reduce False-Positive Smart Alerts

There's significant variation in how organizations use SaaS applications, so one Smart Alert rule is rarely effective for everyone.

Detecting unexpected deletion is generally the most effective uses of Smart Alerts, with the fewest false positives. For your tables that should be watched, it is best to set a Smart Alert for at least 25% of records being deleted or setting a specific number of records being deleted.

There are several factors that can contribute to false positives in Smart Alerts, resulting in noise and alert fatigue. Configuring a percentage change threshold on objects with fewer than 150 records has a high false-positive rate because small changes equate to a high percentage change.

For many SaaS applications, it can be difficult to discern between normal versus abnormal inserts and updates. An effective solution can be to set Smart Alerts with a high threshold value of inserts and updates on tables that have high risk of corruption, such as active integrations and frequent changes.

## Metadata Smart Alerts

Configuring Smart Alerts on metadata changes can proactively detect unwanted modifications to the SaaS schema.

## When are Statistical Outlier Smart Alerts Useful

The definition of a Smart Alert statistical outlier assumes a normal pattern of use around a baseline that is not zero. To avoid high false positive rates, statistical outlier Smart Alerts are only applied when fit-for-purpose. Specifically, a table that shows a normal distribution of modifications over time is a candidate for the statistical outlier Smart Alert. Another appropriate use is if you expect little or no change in a table over time, then the statistical outlier alert will trigger on a change of any magnitude.

- **[Set Up Smart Alerts for Dynamics](https://help.salesforce.com/s/articleView?id=platform.br_o_microsoft_smart_alerts_setup.htm&release=264.0.0&type=5)**  
    Get notified of specific changes in your Dynamics SaaS data and metadata when you define rules for Backup & Recover Smart Alerts to monitor that data. Set a percentage change threshold to minimize false positives and proactively detect unwanted schema modifications.
- **[Set Up Personal Notifications for Dynamics](https://help.salesforce.com/s/articleView?id=platform.br_o_microsoft_setup_my_notifications.htm&release=264.0.0&type=5)**  
    Control email notifications you receive for Microsoft Dynamics services, such as backups, jobs, data privacy, permissions, and alerts. Customize notifications for individual services to stay informed about the features that are important to you.