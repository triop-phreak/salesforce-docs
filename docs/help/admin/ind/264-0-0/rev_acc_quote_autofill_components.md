---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4da18af41f0ed0fb5c4634777538b94b2e7775c3aba4e813a946f14718672c34
title: Quote Autofill Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_acc_quote_autofill_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_acc_quote_autofill_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7635fbc5802ccb1183b1bcb935d52d94e6e7871fba23e5b36e9634b691311b1b
description: Review the action, permission set, and layout field installed with the Quote Autofill from Opportunity bundle.
products:
  - Revenue Cloud
release: "264"
---
# Quote Autofill Components

Review the action, permission set, and layout field installed with the Quote Autofill from Opportunity bundle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Advanced license</a>.</td></tr></tbody></table>

## Installed Components

Bundle installation deploys the Autofill Quote button and quick action metadata and assigns the permission set to the admin.

  
| Component | Name | Purpose |
| --- | --- | --- |
| Quick action | Autofill Quote | Invokes a new quote form with header fields populated from opportunity data. Available from an opportunity page layout. |
| List view button | Autofill Quote | Invokes a new quote form with header fields populated from opportunity data. Available from the quote list view search layout. |
| Permission set | Autofill Quotes from Opportunities | Provides access for users who start Autofill Quote |
| Quote field | Account for Quote | Shows the account value on the quote page layout after you add the field |

The quote list view button and the opportunity quick action are separate layout placements. Add both so your sales reps can start the action from either location. If the opportunity has a price book, the accelerator copies the price book to the quote in the background.