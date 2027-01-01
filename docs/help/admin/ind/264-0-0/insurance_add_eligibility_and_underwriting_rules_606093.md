---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81c135d96983f433cc99427dc3f8b1636ce03d32234b19c195a6deb6570eed20
title: Add Eligibility and Underwriting Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_add_eligibility_and_underwriting_rules_606093.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_add_eligibility_and_underwriting_rules_606093.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 75d121d6f6c62df887c86e89e9e899f5e2cd69ef3dfbab0574ef4cd1f88a0849
description: Vlocity Insurance uses eligibility rules to filter a root product in or out of quotes at runtime. Underwriting (workflow) rules determine when a runtime quote for a root product can be automatically issued as a policy, when it must be sent to underwriting, and when a policy issue is automatically declined.
products:
  - Insurance
release: "264"
---
# Add Eligibility and Underwriting Rules

Vlocity Insurance uses eligibility rules to filter a root product in or out of quotes at runtime. Underwriting (workflow) rules determine when a runtime quote for a root product can be automatically issued as a policy, when it must be sent to underwriting, and when a policy issue is automatically declined.

For example:

- If an insurance product isn't available in Alaska, use a simple eligibility rule to exclude it from quotes for customers with an Alaska address.
- Set up underwriting rules to automatically issue a homeowners product if the value of the building is under $500,000, to send the quote to underwriting for building values between $500,000 and $1 million, and to automatically decline policy issuance if the value is over $1 million.

To learn how to add eligibility rules, see [Create Product Eligibility Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_create_product_eligibility_rules_607661.htm&release=264.0.0&type=5 "Insurance uses eligibility rules to help determine what insurance products and optional coverages a customer is eligible for. You can use eligibility rules in the quote process to screen out insurance products and optional coverages that a potential customer doesn't qualify for. For example, you can create an eligibility rule for a Medicare supplement insurance product that screens out anyone under the age of 65.").

To learn how to add underwriting rules, see [Underwriting (Workflow) Rules](https://help.salesforce.com/s/articleView?id=ind.insurance_underwritingworkflowrules_607457.htm&release=264.0.0&type=5 "Underwriting (workflow) rules can help automate your business processes as quotes get issued as policies, when policies become eligible for mid-term adjustments (MTAs), when it's time to renew or cancel a policy, and for claims processing.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)

Note

Additional rules may apply to all products that use a specific state model. If the state model a product uses has state transition rules, don't create underwriting rules that do the same things.