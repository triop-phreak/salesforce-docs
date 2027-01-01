---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d5fc588664f4f68690faa8ad212f4b73b71a76f675ef54dcb140ee3e6b6614c
title: CLM Guest User Changes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_clm_guest_user_changes_28273.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_clm_guest_user_changes_28273.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2e32bbd339fde3288e06b1ce97e6a58f0dbb65d793c6ee1a5554229ffe069cd
description: Guest users can generate documents, such as a draft quote, and document generation has been enhanced to maintain data security.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# CLM Guest User Changes

Guest users can generate documents, such as a draft quote, and document generation has been enhanced to maintain data security.

For a guest user, CLM document generation now expects an encrypted ID (for example, Order, Quote, Contract) as input. For details for getting these encrypted IDs, see CPQ and Digital Commerce Changes for Guest Users.

To set up guest users to generate documents, see Setting Up Community Guest Users for Document Generation.

For details on the OmniScript for generating documents, see Using the docGenerationSample/singleDocxLwcGuestUser OmniScript.