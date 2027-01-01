---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b049480b04d037368b78a754cf1aaf440a4774d519c1c54c8f4caf36a01a7d92
title: Guest User Setup for Vlocity Products
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_guest_user_setup_for_vlocity_products_27920.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_guest_user_setup_for_vlocity_products_27920.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0f4abbefb52088c4398eb202fa4f049c77c46bec7d9bd986f559b0d5aa1ef400
description: Guest user profiles must be configured to allow access to the namespace.ITrigger class. Because this class is used across Vlocity products, use the appropriate product namespace, such as vlocity_cmt or vlocity_ins.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Guest User Setup for Vlocity Products

Guest user profiles must be configured to allow access to the `namespace.ITrigger` class. Because this class is used across Vlocity products, use the appropriate product namespace, such as `vlocity_cmt` or `vlocity_ins`.

For example, the HelpCenter profile gives guest users access to a community. For this profile, open the Apex Class Access.

Add the `ITrigger` class and other required APIs or services.