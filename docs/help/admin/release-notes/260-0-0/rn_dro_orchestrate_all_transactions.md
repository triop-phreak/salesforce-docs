---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f71c3ce1988a21d6ef37d441247d98019840cb785f57aae300f6488ea1b8401c
title: Extend Orchestration to All Business Transaction Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_dro_orchestrate_all_transactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dro_orchestrate_all_transactions.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc4e5389c236eaddfe0e8c843685974918e2a64e1e47270043c88f62603431d2
description: Design and run orchestration for any business process with the usage type framework. Bring your own context definition and automate new business processes for non-sales transactions. For example, automate the Dunning process using the Collections Plan object. Dynamic Revenue Orchestrator (DRO) further automates generation of a generic, product-independent plans for orders.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Extend Orchestration to All Business Transaction Types

Design and run orchestration for any business process with the usage type framework. Bring your own context definition and automate new business processes for non-sales transactions. For example, automate the Dunning process using the Collections Plan object. Dynamic Revenue Orchestrator (DRO) further automates generation of a generic, product-independent plans for orders.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions of Agentforce Revenue Management, formerly Revenue Cloud, with the Revenue Cloud Advanced license.

**How:** To orchestrate a business process that’s not based on a sales transaction, configure Orchestration Plan Config Mapping with the object and a custom context definition. DRO orchestrates the object based on the context definition and its custom object mapping.