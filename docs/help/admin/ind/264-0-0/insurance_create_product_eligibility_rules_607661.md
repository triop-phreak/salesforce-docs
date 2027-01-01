---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 52cb053a242376a798997208dd8e489d836d781434711fe8800b52bfafef43e7
title: Create Product Eligibility Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_create_product_eligibility_rules_607661.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_create_product_eligibility_rules_607661.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fdeba6c035bb35e309e1100fc462c6b410d743e7b4d6926ed90461ce8138ac78
description: Insurance uses eligibility rules to help determine what insurance products and optional coverages a customer is eligible for. You can use eligibility rules in the quote process to screen out insurance products and optional coverages that a potential customer doesn't qualify for. For example, you can create an eligibility rule for a Medicare supplement insurance product that screens out anyone under the age of 65.
products:
  - Insurance
release: "264"
---
# Create Product Eligibility Rules

Insurance uses eligibility rules to help determine what insurance products and optional coverages a customer is eligible for. You can use eligibility rules in the quote process to screen out insurance products and optional coverages that a potential customer doesn't qualify for. For example, you can create an eligibility rule for a Medicare supplement insurance product that screens out anyone under the age of 65.

1. On the insurance product page, click the **Rules** tab. (Or **More > Rules** if you can't see the **Rules** tab.)
2. In the Expression field, enter a formula to create your eligibility rule or rules.
    
    To enter more than one eligibility rule, use `AND` or `OR` to separate the rules.
3. (Optional) Enter a descriptive note about this rule. Click the bubble icon and enter text. The note saves automatically.
4. Click **Save**.

When this rule is invoked, the customer or agent sees only the available insurance products that meet this rule (the rule returns TRUE).