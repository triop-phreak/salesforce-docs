---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9b8b91303a666a976b9abec33ad6ddd3f356ab1eb125bfe7ce6b240ad637d2d
title: Considerations for Automated Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customize_automatedactions_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customize_automatedactions_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aa6fcb3a0cff866bd09b5db3ac4bcb39468bfcb917d54d5a4698e8af5dcdf540
description: Before you start working with automated actions, familiarize yourself with relevant limits and special behaviors.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Considerations for Automated Actions

Before you start working with automated actions, familiarize yourself with relevant limits and special behaviors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience and Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

- **[Considerations for Field Update Actions](https://help.salesforce.com/s/articleView?id=platform.workflow_field_update_considerations.htm&release=264.0.0&type=5)**  
    Learn how to use field update actions to their full potential in workflow.
- **[Considerations for Outbound Messages](https://help.salesforce.com/s/articleView?id=platform.workflow_om_considerations.htm&release=264.0.0&type=5)**  
    Review the considerations for using outbound message actions before implementing them in your workflows.

#### See Also

- [Daily Allocations for Email Alerts](https://help.salesforce.com/s/articleView?id=platform.workflow_limits_email.htm&release=264.0.0&type=5 "The daily allocation for emails sent through email alerts is 1,000 per standard user license per org—except for free Developer Edition and trial orgs, where the daily workflow email allocation is 15. The overall org allocation is 2,000,000. This allocation applies to emails sent through email alerts in workflow rules, approval processes, flows, processes, or REST API. Single emails sent to external email addresses are also limited, and how those limits are enforced depends on when your org was created.")