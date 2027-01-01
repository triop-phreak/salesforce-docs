---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9f07a7fdbdfb28500b555a001688bf94de453683da078915e83ac7aa87243e99
title: Collect Compliance Evidence Automatically on a Schedule
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_it_service_cmpl_automated_evidence_collection.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_it_service_cmpl_automated_evidence_collection.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2b077333c15c6c33a28f550a9c6b648ec2c2c9b28032e6eeea4d01687d4a0cf3
description: Move from manual, point-in-time evidence gathering to continuous, automated collection. Set up collection schedules that use any of 256+ prebuilt connectors to link your external systems, run the queries you define, and generate audit-ready evidence artifacts. Your organization stays audit-ready year-round with defensible evidence trails.
products:
  - Cross Cloud
release: "264"
---
# Collect Compliance Evidence Automatically on a Schedule

Move from manual, point-in-time evidence gathering to continuous, automated collection. Set up collection schedules that use any of 256+ prebuilt connectors to link your external systems, run the queries you define, and generate audit-ready evidence artifacts. Your organization stays audit-ready year-round with defensible evidence trails.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions with Agentforce IT Service where Evidence Management is enabled.

**Why:** Compliance teams typically collect evidence by hand ahead of an audit. With Automated Evidence Collection, a low-code connector framework gathers evidence continuously, so you're always audit-ready and your evidence is defensible.

**How:** From the IT Compliance app, create a Collection Schedule in the guided wizard. Choose from 256+ prebuilt connectors to connect an external system such as AWS, Splunk, Jira, or Tenable by using named credentials, define the query to run (SPL, JQL, or KQL), and set the cadence. After you activate the schedule, each run produces an Evidence Artifact record that you can review and attach to your controls.