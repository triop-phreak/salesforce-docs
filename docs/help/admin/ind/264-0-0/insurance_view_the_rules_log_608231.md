---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: dd9d6c9139d183cc720cb612abea9ca74feeee9bab34a1fecd7fc3fc2c550251
title: View the Rules Log
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_view_the_rules_log_608231.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_view_the_rules_log_608231.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1b92ea0d229b625cadba26c964d5271585c8ea527b54a699a1d0317a4a9b7d24
description: The Rules Log shows a history of product underwriting (workflow) and state transition rule runs. For underwriting (workflow) rules, the log shows the history of rules run on a quote, policy, or claim. For state transition rules, the log shows the history of rules run on any object.
products:
  - Insurance
release: "264"
---
# View the Rules Log

The Rules Log shows a history of product underwriting (workflow) and state transition rule runs. For underwriting (workflow) rules, the log shows the history of rules run on a quote, policy, or claim. For state transition rules, the log shows the history of rules run on any object.

To view the Rules Log on the quote, asset (policy), insurance policy, or claim record page, click Rules Log or whatever name was defined for the Rules Log on the record page.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_important.png)

Important Product underwriting rules get triggered by service calls and by clicking state transitions in the UI. Editing the Status field manually in the UI doesn’t trigger underwriting rules, so the Rules Log doesn’t show the history of state transitions made this way.

![Rules Log entries with numbered sections and names](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/r/ruleslog_uwrules.png)

The Rules Log groups details by state transition (1). A count of rule runs appears next to transition names.

Expand a product name (2) to review:

- The name of each rule run.
- Whether each rule passed or failed. Rules that evaluate to true have a green checkmark (3) next to them. Rules that evaluate to false have a circle-backslash symbol (4) next to them.
- The name of the instance for which the rule was run, for example, a quote line item.

Expand State Rules to review:

- The name of each state rule run.
- Whether each rule passed or failed.
- The success or failure message for each rule (5).