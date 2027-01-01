---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 156aa92867009054e1b468ea2c9e296fc06b655357c1f6037293bb0e2a6de78a
title: Configure Quick Account Summary
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_next_best_customer_configure_quick_account_summary.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_next_best_customer_configure_quick_account_summary.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a77046fdaed6033b9ecb821864a28445ffd775a2a5948c69f0cf98cebd0efbf4
description: Add quick account summary to the Next Best Customer card so users can evaluate account recommendations at a glance, eliminating the need to navigate to rationale pages.
products:
  - Life Sciences
release: "264"
---
# Configure Quick Account Summary

Add quick account summary to the Next Best Customer card so users can evaluate account recommendations at a glance, eliminating the need to navigate to rationale pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Before you add a quick summary to the Next Best Customer card, create a custom field for an account-related object.

1. From Setup, in the Quick Find box, find and select **Actionable Relationship Center**.
2. Edit the NBC Card template, and click **Switch to Card**.
3. Add a new element or select an existing element to add the custom field.
4. Click **Add Field**.
5. For Source Object, select the object that you've created a custom field for.
6. For Source Field, select the custom field.
7. Optionally, select the font size.
8. For quick rationale summaries, provide your own data or use [Agentforce for Account Summarization](https://help.salesforce.com/s/articleView?id=ind.lsc_account_summarization_agentforce.htm&type=5&language=en_US).