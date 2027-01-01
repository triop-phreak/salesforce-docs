---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c72ea1fbc98695117358b69658253f9fad5124746e598f2fecaad8da96fa1ca9
title: Control What a Third-Party Agent can Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/headless_toolkit_app_control_third_party_agent_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.headless_toolkit_app_control_third_party_agent_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cfebc2e202a5fac04239b9571d9f4bea403e2f49bd400a65e8ed7181dcf364c8
description: When a third-party agent acts for your users, it has the same access they do and can create, read, edit, and delete any record they can access. Giving it a scope lets you limit the objects and fields it can use. Use the Headless Toolkit App to assign a scope so the agent can work only with the data and actions that both the user's permissions and the scope allow.
products:
  - Salesforce Platform
release: "264"
---
# Control What a Third-Party Agent can Access

When a third-party agent acts for your users, it has the same access they do and can create, read, edit, and delete any record they can access. Giving it a scope lets you limit the objects and fields it can use. Use the Headless Toolkit App to assign a scope so the agent can work only with the data and actions that both the user's permissions and the scope allow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Starter Suite</strong>, <strong>Pro Suite</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, <strong>Core</strong>, <strong>Advanced</strong>, and <strong>Max</strong> Editions. Also available with an upgrade in <strong>Professional</strong> and <strong>Performance</strong> Editions.</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-headless_toolkit_app-264-0-0-production-enus/28d5643e-d4f6-41fe-93dd-afc89dcd203f/images/icon_example.png)

Example At Northern Trail Outfitters (NTO), Account Executives (AEs) spend hours researching accounts before client calls. To save them time, the sales operations team built a Deal Prep agent in Claude that summarizes deal history, key decision-makers, and recent activity. The admin assigns a scope that gives the agent read-only access to Account, Contact, and Opportunity records, and removes the ability to edit or delete. The agent can't touch Lead, Case, or Contract data. The admin also creates a permission set, Deal Prep Assistant Access, and assigns it to the reps who use the agent.

## How a Scope Applies to a Third-Party Agent

By default, a third-party agent works within the permissions of the user it acts for. Agent Access lets you narrow that further with a scope, so the agent can reach only the objects and actions you choose. Scopes apply only to CRUD-supported objects (Create, Read, Edit, and Delete) and Field-Level Security (FLS). See [CRUD, FLS and Sharing](https://developer.salesforce.com/blogs/engineering/2010/11/crud-fls-and-sharing).