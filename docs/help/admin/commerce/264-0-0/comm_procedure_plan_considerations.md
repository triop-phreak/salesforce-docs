---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0857fd05cdde564f6d45f80f08eaf2709cb01223d51e4065e708d1437110b1ad
title: Considerations for Pricing Procedure Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_procedure_plan_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_procedure_plan_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6b216f14f1867df371bfdd8dd850ca366b648528834697898140eff8d0a869b
description: Review these considerations when working with pricing procedure plans in your B2B store.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Considerations for Pricing Procedure Plans

Review these considerations when working with pricing procedure plans in your B2B store.

- Use pricing procedure plans only for standard products. Pricing procedure plans don't support the request quote feature.
- Unassign a procedure plan from the store before deactivating it.
- To avoid disruptions, make and test procedure plan changes in a lower environment before moving them to production.
- Make sure that your Apex code includes timeout and exception handling, as any failure during execution results in a pricing failure.
- Optimize your Apex code for performance, as execution introduces performance overhead.