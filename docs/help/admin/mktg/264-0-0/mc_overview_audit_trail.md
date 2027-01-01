---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a87e5847114e651088dc7f3eccc8aee99bf3849f36cc84b264d21dc76b891f55
title: Audit Trail
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_audit_trail.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_audit_trail.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7a123eb6343a1662cd67b07141cd96b9e65a4fe93efa66b47ded910aabf7c07e
description: View Marketing Cloud Engagement access and activity records with Audit Trail. Pull Audit Trail records in Automation Studio data extracts or by using REST API. Analyze the information from Audit Trail in your preferred tools or archive it for later reference.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Audit Trail

View Marketing Cloud Engagement access and activity records with Audit Trail. Pull Audit Trail records in Automation Studio data extracts or by using REST API. Analyze the information from Audit Trail in your preferred tools or archive it for later reference.

Keep these considerations in mind when you use Audit Trail:

- Beginning in August 2026, Basic Audit Trail is on by default in all accounts where either Basic or Advanced Audit Trail wasn’t previously active. It can’t be turned off.
- The parent business unit can view audit and security events for itself and all its child accounts.
- Audit Trail data uses the Central Standard Time (CST) time zone.

- **[Basic Audit Trail Metrics](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_audit_trail_basic_metrics.htm&release=264.0.0&type=5)**  
    Basic Audit Trail provides fundamental security-related metrics. With Basic Audit Trail, Marketing Cloud Engagement retains 30 days of data. Basic Audit Trail is on by default in all accounts.
- **[Advanced Audit Trail Metrics](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_audit_trail_advanced_metrics.htm&release=264.0.0&type=5)**  
    Advanced Audit Trail is available as an add-on. It includes all the metrics that Basic Audit Trail provides, and extra metrics related to channels, sites, analytics, and automations. Advanced Audit Trail retains data for 60 days.
- **[Use Audit Trail](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_use_audit_trail.htm&release=264.0.0&type=5)**  
    A security admin user can view access and activity records from user tasks in Marketing Cloud Engagement.

#### See Also

- [Use Audit Trail](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_use_audit_trail.htm&release=264.0.0&type=5 "A security admin user can view access and activity records from user tasks in Marketing Cloud Engagement.")
- [Create an Audit Trail Data Extract Activity](https://help.salesforce.com/s/articleView?id=mktg.mc_as_create_an_audit_trail_data_extract_activity.htm&language=en_US)