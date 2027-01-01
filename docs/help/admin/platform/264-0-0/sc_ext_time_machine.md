---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c3fcc75988482d37b77d2365814c9494a4e0ff57fa76ba8138b1c86debe033f
title: Time Machine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/sc_ext_time_machine.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.sc_ext_time_machine.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ece6da11173eaf48f9672d7314b2b8a4505183b398d742c33bc8dc181d88fa05
description: The Time Machine allows you to view results from previous analysis jobs within Security Insights and the Platform Encryption Analyzer, along with previous snapshots that were scheduled and captured in Data Classification and the History Retention Policy Manager.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Time Machine

The Time Machine allows you to view results from previous analysis jobs within Security Insights and the Platform Encryption Analyzer, along with previous snapshots that were scheduled and captured in Data Classification and the History Retention Policy Manager.

When a previous analysis or snapshot is selected, the data in the tab is updated to reflect the results from that analysis or snapshot. Help text provides information from that analysis or snapshot, as well as a link to exit the Time Machine.

## Security Insights Time Machine Features

The Timeline view and List view are specific to Security Insights and provide users with greater insight into analysis jobs.

The Timeline view provides this information for a selected node:

- The date of the selected node.
- A timestamp for each analysis job that ran.
- If there were any policy changes between analysis jobs.
- If the job was canceled or encountered any errors.

The List view provides this information for all analysis jobs:

- A date and timestamp.
- An execution number.
- The status of each job.
- Which user started the job.
- Details of the analysis.
- If there were any policy changes or errors.