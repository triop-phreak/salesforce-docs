---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5827befed74fac84454b7bd4efad9df023190d79090da4a3023e762648667f49
title: Enhanced Email and the Outlook Integration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/app_for_outlook_enhanced.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.app_for_outlook_enhanced.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 344760189e576cf83e3dcba27882c36ee4c6f00780f1943b44c675739b48c77a
description: Turn on Enhanced Email in the Outlook integration and Sync setup page so sales reps can relate emails to relevant Salesforce records quicker and more easily.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Enhanced Email and the Outlook Integration

Turn on Enhanced Email in the Outlook integration and Sync setup page so sales reps can relate emails to relevant Salesforce records quicker and more easily.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud, Service Cloud, and Lightning Platform in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

With Enhanced Email:

- Reps can relate emails to Salesforce records while composing the emails.
- Reps can relate an email to all relevant contacts, leads, and users.
- When reps relate an email to a relevant account, opportunity, case, or custom object, all contacts, leads, and individuals on the email are automatically related.
- Related emails maintain their rich HTML formatting, so emails have the same look and feel in Salesforce as they did in Outlook®.

## Considerations for Enhanced Email with the Outlook Integration

Before turning on Enhanced Email with the Outlook integration, review the following considerations:

- Sales reps can relate an email to individuals, including contacts, leads, and Salesforce users who are included on the email recipient list.
- In addition to the email recipients, sales reps can relate an email to one more Salesforce record, such as account, opportunity, case, or custom object.
- For emails related to a case, sales reps can change the relationship to another case after deleting the original Email Message record. This action removes the original relationship.
- For emails related to a lead, sales reps can change the relationship to another lead if that lead is the email’s recipient or sender.
- For emails related to an account, opportunity, or a custom object record, sales reps can change the relationship to any other Salesforce records, except cases.