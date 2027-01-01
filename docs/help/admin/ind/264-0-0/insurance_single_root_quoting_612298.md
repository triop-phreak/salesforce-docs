---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a04a6b01126e4f27270ef4c58a7ddaf509c98617788361ca8f8aad0a8988c3f
title: Single Root Quoting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_single_root_quoting_612298.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_single_root_quoting_612298.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 48915f27b7646cc61091d5c43a89dff5282da3930e1653cde5f52f5e7933e940
description: You can configure quotes directly in the Quote object, without any need to go through an OmniScript flow.
products:
  - Insurance
release: "264"
---
# Single Root Quoting

You can configure quotes directly in the Quote object, without any need to go through an OmniScript flow.

We've built the Quote UI using Salesforce Lightning web component technology. You don't need to extend most of these Lightning web components to offer a full-featured experience to your users who work with insurance quotes.

Your basic workflow:

1. [Create a New Single Root Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_create_a_new_single_root_quote_612379.htm&release=264.0.0&type=5 "To estimate how much a policy would cost, you use a quote.")
    
    To estimate how much a policy would cost, you use a quote.
2. [Configure a Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_a_quote_612433.htm&release=264.0.0&type=5 "Once you have created a quote, you can configure it to provide your customer with exactly the coverage they need.")
    
    Once you have created a quote, you can configure it to provide the coverages needed.

After you've created and configured a quote, there are several other things you may want to do and be aware of:

- [Quote Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_quote_rating_612853.htm&release=264.0.0&type=5 "You can rate quotes as many times as you need to during the quoting process. When you rate a quote, optional coverage validation rules and optional coverage relationship rules run, and a price is created and displayed for the coverage.")
    
    You can rate quotes as many times as you need to during the quoting process. When you rate a quote, optional coverage validation rules and optional coverage relationship rules run, and a price is created and displayed for the coverage.
- [Quote Versioning](https://help.salesforce.com/s/articleView?id=ind.insurance_quote_versioning_612894.htm&release=264.0.0&type=5 "You can create and compare quote versions from a Quote record.")
    
    You can create and compare quote versions from a Quote record.
- [Quote Record Types](https://help.salesforce.com/s/articleView?id=ind.insurance_quote_record_types_612976.htm&release=264.0.0&type=5 "The Type field on the Quote Details tab helps you to differentiate between quotes created for new business and endorsement (mid-term adjustment) quotes.")
    
    The **Type** field on the **Quote** Details tab helps you to differentiate between quotes created for new business and endorsement (mid-term adjustment) quotes.
- [Issue a Policy from the Quote UI](https://help.salesforce.com/s/articleView?id=ind.insurance_issue_a_policy_from_the_quote_ui_612999.htm&release=264.0.0&type=5 "You can issue a policy directly from a quote using the Issue Policy button.")
    
    You can issue a policy directly from a quote using the Issue Policy button.
- [Optional Coverage Rules for Quoting](https://help.salesforce.com/s/articleView?id=ind.insurance_optional_coverage_rules_for_quoting_613045.htm&release=264.0.0&type=5 "When you make changes to insured items, insured parties, and coverages on the Quote UI, optional coverage rules run. Which rules run and what the system does depends on what you've done to the quote.")
    
    When you make changes to insured items, insured parties, and coverages on the Quote UI, optional coverage rules run. Which rules run and what the system does depends on what you've done to the quote.
- [Commissions for Quoting](https://help.salesforce.com/s/articleView?id=ind.insurance_commissions_for_quoting_613215.htm&release=264.0.0&type=5 "You can use a variety of commission calculations that apply to individual agents and products in different time periods. You get to choose which events trigger a calculation, including quotes. As agents do business, services calculate and save commission data to quote objects so you can view and report on them.")
    
    You can use a variety of commission calculations that apply to individual agents and products in different time periods. You get to choose which events trigger a calculation, including quotes. As agents do business, services calculate and save commission data to quote objects so you can view and report on them.

## What's Next

After you have configured the quote and issued a policy, you can view and modify them on the Policy (Asset) record.

See [Manage Insurance Policies](https://help.salesforce.com/s/articleView?id=ind.insurance_policy_administration_621128.htm&release=264.0.0&type=5 "Insurance Policy Administration extends throughout the lifecycle of an insurance policy. Any updates made to a policy during its term are managed through policy transactions.") to learn more.

- **[Create a New Single Root Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_create_a_new_single_root_quote_612379.htm&release=264.0.0&type=5)**  
    To estimate how much a policy would cost, you use a quote.
- **[Configure a Quote](https://help.salesforce.com/s/articleView?id=ind.insurance_configure_a_quote_612433.htm&release=264.0.0&type=5)**  
    Once you have created a quote, you can configure it to provide your customer with exactly the coverage they need.
- **[Quote Rating](https://help.salesforce.com/s/articleView?id=ind.insurance_quote_rating_612853.htm&release=264.0.0&type=5)**  
    You can rate quotes as many times as you need to during the quoting process. When you rate a quote, optional coverage validation rules and optional coverage relationship rules run, and a price is created and displayed for the coverage.
- **[Quote Versioning](https://help.salesforce.com/s/articleView?id=ind.insurance_quote_versioning_612894.htm&release=264.0.0&type=5)**  
    You can create and compare quote versions from a Quote record.
- **[Quote Record Types](https://help.salesforce.com/s/articleView?id=ind.insurance_quote_record_types_612976.htm&release=264.0.0&type=5)**  
    The **Type** field on the **Quote** Details tab helps you to differentiate between quotes created for new business and endorsement (mid-term adjustment) quotes.
- **[Issue a Policy from the Quote UI](https://help.salesforce.com/s/articleView?id=ind.insurance_issue_a_policy_from_the_quote_ui_612999.htm&release=264.0.0&type=5)**  
    You can issue a policy directly from a quote using the Issue Policy button.
- **[Optional Coverage Rules for Quoting](https://help.salesforce.com/s/articleView?id=ind.insurance_optional_coverage_rules_for_quoting_613045.htm&release=264.0.0&type=5)**  
    When you make changes to insured items, insured parties, and coverages on the Quote UI, optional coverage rules run. Which rules run and what the system does depends on what you've done to the quote.
- **[Commissions for Quoting](https://help.salesforce.com/s/articleView?id=ind.insurance_commissions_for_quoting_613215.htm&release=264.0.0&type=5)**  
    You can use a variety of commission calculations that apply to individual agents and products in different time periods. You get to choose which events trigger a calculation, including quotes. As agents do business, services calculate and save commission data to quote objects so you can view and report on them.