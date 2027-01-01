---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 583d287fe0579ad0218c2371fa4c03a72380403a9c02b70ac43cb872b93c972a
title: Customize Trade Planning Pages with a Developer API
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_tpm_customize_trade_pln_pages.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_tpm_customize_trade_pln_pages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a58fb69968e0a450d125f278a657eff5d7e1840974b0b3ca5af49c92564e882f
description: Tailor Trade Calendar and Account Plan headers to meet customer business needs with a Lightning Web Component API. Preserve familiar workflows and reduce customization, maintenance, and upgrade effort without replacing core logic or making extensive Apex changes. Customize header and toolbar slots and control toolbar button visibility without modifying managed code. Respond to page changes by listening to state-change events. Programmatically trigger grid refreshes or start the process of creating a promotion.
products:
  - Cross Cloud
release: "264"
---
# Customize Trade Planning Pages with a Developer API

Tailor Trade Calendar and Account Plan headers to meet customer business needs with a Lightning Web Component API. Preserve familiar workflows and reduce customization, maintenance, and upgrade effort without replacing core logic or making extensive Apex changes. Customize header and toolbar slots and control toolbar button visibility without modifying managed code. Respond to page changes by listening to state-change events. Programmatically trigger grid refreshes or start the process of creating a promotion.

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, Einstein 1, and Agentforce 1 editions with Consumer Goods Cloud Trade Promotion Management.

**How:** Create a custom wrapper component that embeds the Trade Planning component, listens to its state-change events, and uses the available public methods. Deploy your wrapper to a Lightning page with Lightning App Builder. If you previously cloned the Trade Planning page, update the cloned page after an upgrade by replacing the missing header region with your wrapper.

#### See Also

- [TPM Trade Planning Component Configuration and Customization](https://help.salesforce.com/s/articleView?id=ind.tpm_trade_planning_component.htm&type=5&language=en_US)