---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 614656f4c03bb9a6d5577685caffd24bf112a53fb70acc30ad64cd6a2b5a9254
title: Review Member-Level Premiums for Greater Pricing Transparency
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_group_benefits_member_premium_persistence.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_group_benefits_member_premium_persistence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0149a20ce52cbb64d316f17af2ac40e8d02e002b49c45b330a0d3200e363ac87
description: Review individual member and dependent costs during group quoting instead of relying only on aggregated totals at the root product or coverage level. Persist member-level premiums, taxes, and fees after rating to improve pricing visibility. Capture prorated costs based on quote start and end dates for contract terms and endorsements.
products:
  - Cross Cloud
release: "264"
---
# Review Member-Level Premiums for Greater Pricing Transparency

Review individual member and dependent costs during group quoting instead of relying only on aggregated totals at the root product or coverage level. Persist member-level premiums, taxes, and fees after rating to improve pricing visibility. Capture prorated costs based on quote start and end dates for contract terms and endorsements.

**Where:** This change applies to Lightning Experience in Enterprise and Unlimited editions with Digital Insurance.

**How:** Rate a quote using the Member Stored census rating type, then open View Member Level Cost from the quote line item to review premiums, taxes, fees, and dependent cost details.