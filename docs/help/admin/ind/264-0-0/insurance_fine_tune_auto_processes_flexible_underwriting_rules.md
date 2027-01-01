---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c88463ed996306ef006755b7d11bcec52f243e0c4f246e5661ca93ea9de9614
title: Fine-Tune Automated Processes with Flexible Underwriting Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_fine_tune_auto_processes_flexible_underwriting_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_fine_tune_auto_processes_flexible_underwriting_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6d719b0d05e7a30cd3b7ee0282377cf1197513cea5b4e6b7aac69dc914d3b90
description: Apply underwriting rules to specific types of insured items or parties in a quote or insurance policy. Trigger unique messaging and actions based on whether each rule passes or fails.
products:
  - Insurance
release: "264"
---
# Fine-Tune Automated Processes with Flexible Underwriting Rules

Apply underwriting rules to specific types of insured items or parties in a quote or insurance policy. Trigger unique messaging and actions based on whether each rule passes or fails.

**Where:** These changes apply to Lightning Experience in Professional, Enterprise, and Unlimited editions with the Insurance Industries managed package.

**Who:** Users need the Policy Administration add-on license to use this feature

**Why:** With rule scope defined, processes run more efficiently and accurately because each rule runs for exactly the right line items in a quote or insurance policy. For example, a rule that evaluates the monetary value of a vehicle runs just for vehicles, not for drivers.

**How:** Set the Rule Scope on the root product's Underwriting Rule. The product's Insured Items determine the available rule scopes.

## See Also

[Create an Underwriting Rule](https://help.salesforce.com/s/articleView?id=ind.insurance_create_an_underwriting_rule_607603.htm&release=264.0.0&type=5 "Use underwriting rules to automate quoting, policy, and claims management business processes.For quotes and policies, apply underwriting rules to specific types of insured items or parties, and trigger unique messaging and actions based on whether each rule passes or fails.")