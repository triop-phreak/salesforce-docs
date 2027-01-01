---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d694895973383168ced82937e3cec57373bed5a7444acc284b6b356be5b7541b
title: Remove Individuals from Flows Externally via API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_automate_flow_marketing_cloud_remove_individuals_via_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_marketing_cloud_remove_individuals_via_api.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0ee40a71201cc1a6bd315476b6b15a106150905a1b985e4c4908d9fd715c680
description: Remove individuals from flows when external systems trigger exits via API. For example, exit customers from flows when they complete an order or when they reach a specified status. This update provides more flexibility to coordinate flow exits with external systems.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Remove Individuals from Flows Externally via API

Remove individuals from flows when external systems trigger exits via API. For example, exit customers from flows when they complete an order or when they reach a specified status. This update provides more flexibility to coordinate flow exits with external systems.

**Where:** This change applies to Lightning Experience in Foundations, Marketing Cloud Growth, and Marketing Cloud Advanced editions.

**How:** Configure exit rules that can be triggered via API. Use the new REST API endpoint to exit individuals from flows programmatically. When API calls are received, individuals are immediately removed. API-driven exit rules work across segment-triggered flows, automation event-triggered flows, and on-demand flows.