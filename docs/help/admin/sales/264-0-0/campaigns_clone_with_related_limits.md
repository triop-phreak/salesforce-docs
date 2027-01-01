---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f1a7f0f5815b17c217c2e61a35952109acb05418eb66d87ad37362746165394
title: Allocations for Cloning Campaigns with Related Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/campaigns_clone_with_related_limits.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.campaigns_clone_with_related_limits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6da5535bae9b5b19de31950d7c241eb1fb3396b5f6082e687e4a7e4c53d10c71
description: Each campaign cloning operation can support a certain number of related records.
products:
  - Sales Cloud
release: "264"
---
# Allocations for Cloning Campaigns with Related Records

Each campaign cloning operation can support a certain number of related records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The related items included in this table refer to assets that are created in Account Engagement.

  
| Type | Related Item Description | Maximum |
| --- | --- | --- |
| Form | A form | 10 |
| Form field | An individual field from a form | 50 |
| Form field value | An individual value used in form field picklists | 350 |
| Form field conditional | A conditional field in a form | 5 |
| Completion action | A completion action that’s used with a form, form handler, custom redirect, or file | 5 |
| Form handler | A form handler | 10 |
| Form handler field | An individual field from a form handler | 25 |
| File | A file stored in Account Engagement | 10 |
| Custom redirect | A custom redirect | 10 |
| Prospect field dependency | A dependent field in a form | 25 |
| Landing page | A landing page | 10 |
| Layout template region | A saved region that’s used in a landing page template | 10 |