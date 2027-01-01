---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73399f56eb4e28cd8528a10b57f1cae10b1cd55c6c50dc989f09c763e78d81a6
title: Security Insights Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sc_ext_security_insights_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sc_ext_security_insights_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04a44efaca48328b8190a176e1a9128cad08b729de49a241bebf9ea3b89bf703
description: Security Insights offers alerts that can be created, configured, and subscribed to.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Security Insights Alerts

Security Insights offers alerts that can be created, configured, and subscribed to.

There are four categories of Security Insights alerts.

- Security Insights Reports
    - Action Plan: An emailed report, detailing each Security Insight and the score achieved. Information and recommendations outline what is required to improve the scores for each insight and category.
    - Progress Report: This emailed report compares the Security Insights results from the last analysis with the most recent, and highlights key changes.
- Scores
    - Administrative Permissions Score
    - Data Classified
    - Data Egress Score
    - Data Tracking Score
    - Data Vulnerability Score
- Integration
    - New Connected Apps are added
    - New Insecure Remote Site Settings are found
- High Risk Permissions
    - Assigned to Profiles, Permission Sets, or Permission Set Groups
    - Assigned to Users

- **[Create Security Insights Alerts](https://help.salesforce.com/s/articleView?id=platform.sc_ext_create_alerts.htm&release=264.0.0&type=5)**  
    Manage your company's security proactively with Security Insights alerts. Customize alerts to focus on specific security insights, such as administrative permissions or data vulnerability.
- **[Subscribe to Security Insights Alerts](https://help.salesforce.com/s/articleView?id=platform.sc_ext_subscribe_alerts.htm&release=264.0.0&type=5)**  
    Receive progress reports that compare the results of the latest security analysis with previous ones. Improve planning and resource allocation for security measures by tracking improvements or regressions in security settings over time.
- **[Scheduling Automated Snapshots](https://help.salesforce.com/s/articleView?id=platform.sc_ext_schedule_automated_snapshots.htm&release=264.0.0&type=5)**  
    You can schedule a Platform Encryption Analysis, Data Classification Snapshot, Security Insights Refresh, History Retention Policy Snapshot, and Fill Rates Analysis. These can be configured to run on a Daily, Weekly, or Monthly basis. When scheduling, it is recommended to schedule the Platform Encryption Analysis to run separately from the Security Insights job, with a two to three hour buffer between them.