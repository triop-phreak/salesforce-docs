---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 757d60126475ec9bb60a39927f90937e6925f424811d138c75965f436d4b2e24
title: Eliminate Checkout Disruptions for Nontaxable Scenarios with Vertex
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_pos_tax_errors_vertex.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_pos_tax_errors_vertex.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48795681db394a98d310ab4d6d08a39c8fa12a4590e3a0d0e56f40b44cada45b
description: Avoid tax calculation errors in cases where a region or item isn't subject to tax and no exemption rule is configured. Previously, transactions involving nontaxable regions or items without an exemption rule triggered calculation failures. These failures disrupted the checkout experience and required manual intervention or a support request to Vertex.
products:
  - Cross Cloud
release: "262"
---
# Eliminate Checkout Disruptions for Nontaxable Scenarios with Vertex

Avoid tax calculation errors in cases where a region or item isn't subject to tax and no exemption rule is configured. Previously, transactions involving nontaxable regions or items without an exemption rule triggered calculation failures. These failures disrupted the checkout experience and required manual intervention or a support request to Vertex.

**Where:** This change applies to Point of Sale.

#### See Also

- [_Salesforce Help:_ Integrate Vertex (can be out of date or unavailable during preview)](https://help.salesforce.com/s/articleView?id=commerce.rt_adv_config_3p_int_tax_vertex.htm&language=en_US)