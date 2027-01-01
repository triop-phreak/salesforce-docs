---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: caf804dcec8baf0a2fd1dee38b001e215511b74481033463e37afc7245402585
title: Update Your Data Pipelines for the Chat Transcript Storage Migration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_data_pipelines_chat_transcript.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_data_pipelines_chat_transcript.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f2addaa97c9dfe7593b8fdbaa906daef5b8d7881e89d1bbd6007a2e01b166e33
description: To optimize platform performance and reduce latency, Salesforce Agentforce Service is migrating chat transcript storage from the Salesforce Platform to Amazon Web Services (AWS). Because legacy methods for querying transcript data directly from the platform will be unavailable, you must transition your data pipelines, BI layers, and integrations to use the new features.
products:
  - Cross Cloud
release: "262"
---
# Update Your Data Pipelines for the Chat Transcript Storage Migration

To optimize platform performance and reduce latency, Salesforce Agentforce Service is migrating chat transcript storage from the Salesforce Platform to Amazon Web Services (AWS). Because legacy methods for querying transcript data directly from the platform will be unavailable, you must transition your data pipelines, BI layers, and integrations to use the new features.

**Where:** This change applies to Agentforce Service in Enterprise, Performance, Unlimited, and Developer editions with Foundations or Agentforce 1 editions. View [supported editions for messaging](https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&type=5&language=en_US) and [supported editions for voice](https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&type=5&language=en_US).

**When:** This nonreversible change applies to the remaining customer organizations in rolling phases starting June 20, 2026.

**Why:** Moving to AWS ensures better scalability and faster data retrieval for your service orgs. Advance notification of this infrastructure shift was previously distributed via Legal sub-processor alerts to opted-in customers and is also published on the official [Salesforce Infrastructure and Sub-processors](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/misc/salesforce-infrastructure-and-subprocessors.pdf) (I&S) documentation.

**How:** To prepare for this deployment, update your data pipelines and integrations immediately so you don’t lose access to your query data. Review the full transition details on how to [access conversation data](https://developer.salesforce.com/docs/service/messaging-object-model/guide/messaging-object-model-access-data.html) to guide your migration.