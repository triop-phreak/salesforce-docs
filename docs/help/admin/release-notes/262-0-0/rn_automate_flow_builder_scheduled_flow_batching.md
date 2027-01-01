---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae80443a9d30764c13600888a828836d31ea797f91b433547cf1385c4314854a
title: Improve Performance with Batching for Scheduled Flows
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_builder_scheduled_flow_batching.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_scheduled_flow_batching.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bad95787fb85f2331faaeb9de3f4f45eaa21657da9851fdef3c6f6f01f387c43
description: Optimize the execution of your scheduled flows and avoid hitting governor limits by specifying a custom batch size. Partition flow interviews into smaller batches ranging from 1 to 200 directly from the flow’s start element. Previously, scheduled flows processed interviews in default batch sizes of 200, which can exhaust resources in complex automations.
products:
  - Cross Cloud
release: "262"
---
# Improve Performance with Batching for Scheduled Flows

Optimize the execution of your scheduled flows and avoid hitting governor limits by specifying a custom batch size. Partition flow interviews into smaller batches ranging from 1 to 200 directly from the flow’s start element. Previously, scheduled flows processed interviews in default batch sizes of 200, which can exhaust resources in complex automations.

**Where:** This change applies to Lightning Experience and Salesforce Classic in Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions. The scheduled flows must be using a runtime version of 63.0 or later.

**How:** To configure a custom batch size, open the flow, and then open the Start element to select an object. Under Advanced Options, enter the maximum batch size.