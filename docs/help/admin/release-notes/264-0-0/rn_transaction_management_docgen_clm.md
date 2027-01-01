---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31034bc62570e2fc1668238023cb10bc70d6121718321c15c8e2eba4ec568c08
title: Generate Documents for Quotes via CLM
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_transaction_management_docgen_clm.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_transaction_management_docgen_clm.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b629aa8919fdd19a0c2313d3630b6587b5045a5b50b71017706abb219c7ff0d
description: Generate quote documents that mirror what your reps see on screen, including nested product groups up to 5 levels deep. CLM Document Generation now displays groups, subgroups, and bundles in the same order and structure as your quote, even for quotes with up to 15,000 line items and 1,000 bundles. Configure your quote template to show group hierarchy using indentation, bullets, or color, so proposals are easy for customers to follow
products:
  - Cross Cloud
release: "264"
---
# Generate Documents for Quotes via CLM

Generate quote documents that mirror what your reps see on screen, including nested product groups up to 5 levels deep. CLM Document Generation now displays groups, subgroups, and bundles in the same order and structure as your quote, even for quotes with up to 15,000 line items and 1,000 bundles. Configure your quote template to show group hierarchy using indentation, bullets, or color, so proposals are easy for customers to follow

**Where:** This change applies to Lightning Experience in Enterprise, Unlimited, and Developer editions of Revenue Cloud, formerly Revenue Cloud, with the Revenue Cloud Advanced license.

**How:** Set up a Quote document template and add the Generate Quote PDF via DocGen quick action to the Quote page layout. Sales reps click the quick action to generate quote documents, which are automatically added to the Quote PDFs related list on the Quote record.