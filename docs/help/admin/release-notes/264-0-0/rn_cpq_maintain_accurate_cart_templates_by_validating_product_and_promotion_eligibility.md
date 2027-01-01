---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70927efe984c55686798aa38a0b0822dc7a6ddbc93846915c211613ade26afec
title: Enforce Template Access Controls and Validate Product and Promotion Eligibility at Save and Apply
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_cpq_maintain_accurate_cart_templates_by_validating_product_and_promotion_eligibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_cpq_maintain_accurate_cart_templates_by_validating_product_and_promotion_eligibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b97035478bb08f1b3559b0314f8fadf86d2258c2fde75851a3cce3ab6440d072
description: Quote and Order Templates include a built-in security model that keeps sensitive pricing and product configurations visible only to specific people. The draft templates stay hidden from sales reps until approval and blocking of direct deletes to ensure controlled cleanups. Admins have complete CRUD access and can invoke all API-level operations. Standard users can read templates and invoke a subset of API-level operations, which are get, search, and apply. Golden users have CRUD access to the shared and owned records, along with access to all API-level operations. When saving or applying a template, Industries CPQ validates all products and promotions are orderable, active, context-qualified, and within their effective date range before committing any configuration. This implementation surfaces the disqualified products with clear, actionable error messages, and only valid pricing goes ahead during both save and apply flows.
products:
  - Cross Cloud
release: "264"
---
# Enforce Template Access Controls and Validate Product and Promotion Eligibility at Save and Apply

Quote and Order Templates include a built-in security model that keeps sensitive pricing and product configurations visible only to specific people. The draft templates stay hidden from sales reps until approval and blocking of direct deletes to ensure controlled cleanups. Admins have complete CRUD access and can invoke all API-level operations. Standard users can read templates and invoke a subset of API-level operations, which are get, search, and apply. Golden users have CRUD access to the shared and owned records, along with access to all API-level operations. When saving or applying a template, Industries CPQ validates all products and promotions are orderable, active, context-qualified, and within their effective date range before committing any configuration. This implementation surfaces the disqualified products with clear, actionable error messages, and only valid pricing goes ahead during both save and apply flows.

**Where:** This change applies to Salesforce Classic and Lightning Experience in all editions with the Communications, Media, and Energy & Utilities managed package.

**Who:** This feature is available to users with the Industries CPQ license and the necessary permissions to configure and use Standard Cart APIs.