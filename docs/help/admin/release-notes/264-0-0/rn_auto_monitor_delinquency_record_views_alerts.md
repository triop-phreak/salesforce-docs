---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 323b3ba620c5813819653fbcfaaca41f6e87b58664619b4d9fc02b037517b64c
title: Monitor Delinquency with Consolidated Record Views and Recommendation Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_auto_monitor_delinquency_record_views_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_auto_monitor_delinquency_record_views_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc13b95da5eecd8fcbc336049826978d57d8d1fef7b30d13bf3a48fddc3fc94d
description: Give collections specialists proactive visibility into delinquency from a single place. On the Collection Plan record, a consolidated view brings together the account balance, days past due, the milestone timeline, contact history, and active alerts.
products:
  - Cross Cloud
release: "264"
---
# Monitor Delinquency with Consolidated Record Views and Recommendation Alerts

Give collections specialists proactive visibility into delinquency from a single place. On the Collection Plan record, a consolidated view brings together the account balance, days past due, the milestone timeline, contact history, and active alerts.

On the Collection Plan record, a single consolidated view brings together the account balance, days past due, the Collection Plan milestone timeline (such as Notice of Summoning Arrears Sent, Notice of Summoning Arrears Expired, and Notice of Default Sent), contact history, and active alerts. Admins can configure recommendation alerts that surface when an account crosses its delinquency thresholds (for example, prompting the specialist to begin the pre-repossession assessment) so reps can act before deadlines or compliance windows close. These alerts aren't provided out of the box.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Automotive Cloud and the Collections and Recovery capability.

**Who:** Assign the Industries Repossession Management permission set to work delinquent accounts in the Repossession Console. The underlying data model is available with Automotive Cloud. The Automotive Foundation User and Vehicle and Asset Finance Foundation permission sets are prerequisites.

**How:** Open a Collection Plan record to review the consolidated view. To surface the milestone timeline, an admin first adds and configures the Milestone component on the Collection Plan record page; it isn't set up out of the box. Review the Collection Plan milestone timeline, days past due, and any recommendation alert on the record to decide the next action.