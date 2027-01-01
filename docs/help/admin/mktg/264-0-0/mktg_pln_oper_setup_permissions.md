---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9fa8077963b77cf6a1459c95d9d06ec5e880f3a163ec75730bb08bacf124f62
title: Role-Based Permission Set Groups for Marketing Planning and Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_pln_oper_setup_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 699f9f79e9bad6df28fc9bd86dc1dfce656da6b4148dd43e2898962e89d89987
description: Marketing Planning and Operations provides role-based permission set groups. Assign each permission set group to users based on their responsibilities, so they get the access their role needs.
products:
  - Marketing
release: "264"
---
# Role-Based Permission Set Groups for Marketing Planning and Operations

Marketing Planning and Operations provides role-based permission set groups. Assign each permission set group to users based on their responsibilities, so they get the access their role needs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm&amp;release=264.0.0&amp;type=5" title="Marketing Planning and Operations requires specific Salesforce editions and licenses. Learn about the editions, licenses, and add-ons that provide access, including the add-on for planning agents.">View supported editions</a></td></tr></tbody></table>

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_tip.png)

Tip Each of these permission set groups bundles permission sets that grant the system permissions and object access that a role needs. To build custom permission sets and permission set groups instead, first review these groups and their permission sets to learn what the permission sets grant. Then model your custom permissions on them.

## Administration

Assign this permission set group to admins who set up and maintain Marketing Planning and Operations.

  
| Permission Set Group | Who Gets It | What It Provides |
| --- | --- | --- |
| Marketing Planning and Operations Admin | Admin | Administrative access to configure Marketing Planning and Operations, including planning hierarchies. |

## Marketing

Assign these permission set groups to the people who plan and run marketing work.

  
| Permission Set Group | Who Gets It | What It Provides |
| --- | --- | --- |
| Marketing Planning and Operations Leader | CEOs, CMOs, VPs, and directors | Full access to plan and manage marketing work. This access includes creating and managing marketing programs. Goals, campaigns, and tactics align to those programs. |
| Marketing Planning and Operations Specialist | Campaign managers and marketing managers | Access to run marketing work within existing programs and in the Planning & Operations area on campaigns, including goals, tactics, templates, tasks, and governance reviews. Specialists don't create or edit programs. |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_note.png)

Note None of these permission set groups grant access to create a campaign. Instead, they provide access to work with existing campaigns. To create a campaign, a user needs the Marketing User permission.

## Compliance Review

Assign these permission set groups to the people who manage and run compliance reviews.

  
| Permission Set Group | Who Gets It | What It Provides |
| --- | --- | --- |
| Marketing Planning and Operations Compliance Admin | Users who manage compliance controls and rules for your marketing team | Administrative access to define and manage compliance controls and add mandatory compliance rules. |
| Marketing Planning and Operations Reviewer | Brand, legal, and regulatory reviewers | Access to evaluate assigned compliance reviews and record their outcomes. |

## AI Agent

Assign this permission set group to the Agentforce agent that works alongside your marketing team.

  
| Permission Set Group | Who Gets It | What It Provides |
| --- | --- | --- |
| Marketing Planning and Operations Agent User | Users who invoke the agent to create marketing programs and goals. These users are typically also assigned the Marketing Planning and Operations Leader or Specialist permission set group. | Access to use Agentforce capabilities to create marketing programs and goals, build multi-level hierarchies of programs and goals, and look up hierarchy definitions. |

#### See Also

- [_Salesforce Help:_ Assign Permission Set Groups to Users](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_assign.htm&language=en_US)