---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 722454dab74f8b149b903d2a2c6b29780aa59f6b1d49ad6632f8c2ca1ceb495e
title: Scheduling Automated Snapshots
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sc_ext_schedule_automated_snapshots.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sc_ext_schedule_automated_snapshots.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d87a302a2c367426de23ae93df917e6890d062be68202aa0e47fae86e68f4df7
description: You can schedule a Platform Encryption Analysis, Data Classification Snapshot, Security Insights Refresh, History Retention Policy Snapshot, and Fill Rates Analysis. These can be configured to run on a Daily, Weekly, or Monthly basis. When scheduling, it is recommended to schedule the Platform Encryption Analysis to run separately from the Security Insights job, with a two to three hour buffer between them.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Scheduling Automated Snapshots

You can schedule a Platform Encryption Analysis, Data Classification Snapshot, Security Insights Refresh, History Retention Policy Snapshot, and Fill Rates Analysis. These can be configured to run on a Daily, Weekly, or Monthly basis. When scheduling, it is recommended to schedule the Platform Encryption Analysis to run separately from the Security Insights job, with a two to three hour buffer between them.

In addition to setting scheduling preferences, at least one manual Platform Encryption analysis job must be run to set the precedence on field selection. Own recommends accessing the Platform Encryption Analyzer, selecting high-risk fields, and running a manual job. The scheduler then runs as indicated on the Settings tab.