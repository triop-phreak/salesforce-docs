---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 285eebbf4e092d9890acb72dfeee7cc00178b49dd5ab04229e9419fc0159cce4
title: Tailor Your Pricing Strategy to the Needs of Each B2B Store
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_comm_pricing_procedure_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_comm_pricing_procedure_plan.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8bcdf271907910575889d99f96a4faa240b0dbaa1029d94665779ef3f4eaa2aa
description: All stores no longer need to adhere to the same pricing procedure. You can now build custom procedure plans that link specific context definitions to your pricing rules and assign them to individual stores. Add custom logic before and after a pricing procedure to automate pricing without relying on manual workarounds.
products:
  - Cross Cloud
release: "262"
---
# Tailor Your Pricing Strategy to the Needs of Each B2B Store

All stores no longer need to adhere to the same pricing procedure. You can now build custom procedure plans that link specific context definitions to your pricing rules and assign them to individual stores. Add custom logic before and after a pricing procedure to automate pricing without relying on manual workarounds.

**Where:** This change applies to B2B Commerce in Enterprise, Unlimited, and Developer editions with Revenue Cloud Advanced Edition.

**How:** Enable **Advanced Pricing for Commerce**, and then turn on **Pricing Procedure Plan**. Create a procedure plan from the template, and link your pricing procedure. Optionally, link Apex pre-execution and post-execution hooks to modify inputs or transform price outputs, and then assign the procedure plan to your store.

![Image of the Pricing Settings page with Pricing Procedure Plan enabled](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-262-0-0-production-enus/e945111b-3e0a-4011-accc-d5949363bfcc/salesforce_release_notes/images/commerce/rn_262_comm_procedure_plan.png)

#### See Also

- [_Salesforce Help_: Pricing Procedure Plans for B2B Stores](https://help.salesforce.com/s/articleView?id=commerce.comm_pricing_procedure_plans.htm&language=en_US)