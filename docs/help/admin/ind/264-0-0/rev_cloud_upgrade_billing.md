---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4663bf9d03590d58391e9da3f884dc60ebf992fd8f19d77f052c27a1f8896f9b
title: Billing
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_cloud_upgrade_billing.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_billing.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3b3b228c30694590861008b18f4e0e7b0411d73fdc1ec31db8aa8edec5740ebb
description: Winter '27 introduces a Billing update. If you have previously enabled and set up Billing, perform the required steps after your Salesforce org upgrades to Winter '27 to ensure business continuity and a smooth transition.
products:
  - Revenue Cloud
release: "264"
---
# Billing

Winter '27 introduces a Billing update. If you have previously enabled and set up Billing, perform the required steps after your Salesforce org upgrades to Winter '27 to ensure business continuity and a smooth transition.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

- **[Billing Suspension Target Date](https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_billing_suspend_and_resume.htm&release=264.0.0&type=5)**  
    Starting Winter ’27, Billing evaluates billing suspensions as of the target date, not the run date of the invoice batch run. If you set up suspension periods before Winter ’27, invoice runs that use a target date can generate different invoices than before.
- **[Invoice Download in the Self-Service Billing Portal](https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_billing_portal_invoice_download.htm&release=264.0.0&type=5)**  
    In Winter '27, add community users to the DocGen Document Template Library so that they can download invoice PDF documents in the Self-Service Billing Portal.
- **[BillingContext Context Definition](https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_billing_context_mapping.htm&release=264.0.0&type=5)**  
    From Summer ’25 and onwards, you will not be able to sync existing context definitions that were either cloned or extended from the standard BillingContext context definition. To fix this issue, use the Context Attribute Mapping API to delete duplicate BSGEntitiesMapping attribute mappings.
- **[Revenue Standard Tax Engine](https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_billing_standard_tax_engine.htm&release=264.0.0&type=5)**  
    If you configured the standard tax engine before Summer ’26, complete this task after your org upgrade.
- **[Debit Memo Tax Treatment ID](https://help.salesforce.com/s/articleView?id=ind.rev_cloud_upgrade_billing_debit_memo_tax_treatment.htm&release=264.0.0&type=5)**  
    Starting Summer ’26, the Tax Treatment Id field must be explicitly mapped when creating Debit Memo and Debit Memo Line records.