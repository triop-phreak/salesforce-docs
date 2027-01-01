---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6af8befe71ec065da8985a9f35a012f58931c32332016d06091432a303e348d6
title: Brokerage
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_insurance_brokerage_container.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_brokerage_container.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dcac4143f6c8d93a8c18853431bf7a19db0ab3ac3971bd4f74ef481f7f322437
description: Configure agency billing faster by describing your setup goals to an AI coding assistant. Report on granular policy, participant, asset, and coverage attributes with custom report types. Manage high-volume books of business with brokerage policies that support up to 40,000 records across the full policy lifecycle.
products:
  - Cross Cloud
release: "264"
---
# Brokerage

Configure agency billing faster by describing your setup goals to an AI coding assistant. Report on granular policy, participant, asset, and coverage attributes with custom report types. Manage high-volume books of business with brokerage policies that support up to 40,000 records across the full policy lifecycle.

- **[Configure Agency Billing Faster with an AI Coding Assistant](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_brokerage_agency_billing_ai_coding_assistant.htm&release=264.0.0&type=5)**  
    Describe the agency billing outcome you want in plain language, and let a coding agent guide you through the configuration. Choose how much you want to review before changes apply, from approving each step individually to running the full setup with minimal intervention. The agent configures legal entities, billing treatments, tax and payment rules, accounting, permissions, and license checks for you, so you don't have to work screen by screen through Setup and the guided wizard. When setup is complete, the agent creates a policy so you can verify the configuration.
- **[Report on Insurance Attributes with Custom Report Types](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_brokerage_report_on_attributes_with_custom_report_types.htm&release=264.0.0&type=5)**  
    To support detailed analysis and regulatory reporting with attribute names and values in the same report as related insurance records, build reports and dashboards on granular policy, participant, asset, and coverage attribute data. Create a custom report type, and add the Insurance Policy Attribute, Insurance Participant Attribute, Insurance Asset Attribute, and Insurance Coverage Attribute objects as related objects.
- **[Link Tiers to Rate Plan Types to Choose the Right Tier Faster](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_brokerage_tier_visibility.htm&release=264.0.0&type=5)**  
    Limit which tiers appear for each rate plan type so your brokers see only the tiers that apply when they create a rate plan. Reduce the chance of selecting a tier that doesn't apply. Existing rate plan types stay linked to all tiers until you change the links, so brokers see the same options as before.
- **[Manage Large Brokerage Policies with up to 40,000 Records](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_brokerage_manage_large_policies_40000_records.htm&release=264.0.0&type=5)**  
    Manage high-volume brokerage business with policies that support up to 40,000 records, up from 2,000. Issue, renew, endorse, repurpose, and cancel large, complex policies through the full policy lifecycle in the UI or via Connect REST APIs.
- **[Calculate Premiums for Rate Plan Line Items Before You Save](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_brokerage_calculate_rate_plan_line_items.htm&release=264.0.0&type=5)**  
    Add rate plan line items directly in the Edit Rate Plan Line Items dialog instead of on the standard new-record page. Calculate premiums for new line items before you save them, and review the updated rate plan total. Calculate is available as soon as the dialog opens, so you don't have to edit a field first. New line items are named from the rate plan and tier, for example, Standard Plan - Gold, and you can change the name.
- **[New Connect REST APIs in Brokerage](https://help.salesforce.com/s/articleView?id=release-notes.rn_ins_brokerage_connect_api_resources.htm&release=264.0.0&type=5)**  
    Manage insurance policies at scale by creating draft endorsements, completing endorsements, issuing, and reinstating multiple policies in bulk. Preview rolled-up premium amounts for a draft insurance policy without persisting changes.
- **[New Connect in Apex Methods in Brokerage](https://help.salesforce.com/s/articleView?id=release-notes.rn_ins_brokerage_connect_in_apex_methods.htm&release=264.0.0&type=5)**  
    Manage insurance policies at scale by endorsing, creating draft endorsements, issuing, canceling, and reinstating policies individually or in bulk using Connect in Apex methods. Preview rolled-up premium amounts for a draft insurance policy without persisting changes.
- **[New Invocable Actions in Brokerage](https://help.salesforce.com/s/articleView?id=release-notes.rn_insurance_brokerage_invocable_actions.htm&release=264.0.0&type=5)**  
    Use the new invocable action to preview rolled-up premium amounts for a draft insurance policy hierarchy without creating or updating changes.