---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a99fec3f7f9e4ff7a801c3c123673e3ca0b9b9735dc18dcc95e494c2bdbe8826
title: Approval Routing Configuration in Marketing Planning and Operations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mktg_pln_oper_setup_approvals.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_approvals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dc954d055b1f4bf18fdc80a4038a93c5e44d744e8e7560d05ed0447cb18fdc0
description: An approval routes a piece of marketing work to a person for sign-off before it goes live, such as a marketing director approving a tactic. The marketing team can submit a campaign, marketing program, or marketing tactic for approval. An approval is separate from a compliance review.
products:
  - Marketing
release: "264"
---
# Approval Routing Configuration in Marketing Planning and Operations

An approval routes a piece of marketing work to a person for sign-off before it goes live, such as a marketing director approving a tactic. The marketing team can submit a campaign, marketing program, or marketing tactic for approval. An approval is separate from a compliance review.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_setup_editions.htm&amp;release=264.0.0&amp;type=5" title="Marketing Planning and Operations requires specific Salesforce editions and licenses. Learn about the editions, licenses, and add-ons that provide access, including the add-on for planning agents.">View supported editions</a></td></tr></tbody></table>

Approvals run on Salesforce Advanced Approvals, by using three Marketing Planning and Operations flows that work together. One flow determines which approval process to use. Another routes the record to an approver for sign-off. A third looks up who that approver is. You can customize how each type of work routes.

## The Approval Flows

Each flow plays a specific role, and you can customize how work routes by overriding it.

   
| Flow | Flow API Name | What It Does | Sample Customization |
| --- | --- | --- | --- |
| Marketing Planning Operations: Resolve Approval Routing | `mkt_ops_flows__ResolveApprovalRouting` | Takes the record's object type and returns the approval process to run. This flow is the customization point for routing. | Override it to route each type of work differently. For example, send marketing tactics to a stricter process while campaigns keep the default. |
| Marketing Planning Operations: Route Record for Approval | `mkt_ops_flows__RouteRecordForAppvl` | The approval process that runs. It routes the record to an approver and handles recall. | Build your copy to change the approval steps. For example, require two approvers instead of one. |
| Marketing Planning Operations: Get Manager for User | `mkt_ops_flows__GetManagerForUser` | A background step that Route Record for Approval calls to find the submitter's manager. If there's no manager, it sends the Approver Not Configured alert. | Override it to pick the approver another way, such as by a custom field instead of the submitter's manager. |

## Default Behavior

When someone submits a campaign, marketing program, or marketing tactic, the Resolve Approval Routing flow returns the approval process to run. By default, every object type returns the same one, the Route Record for Approval flow. That process launches and looks up the submitter's manager. The work then routes to the manager for sign-off. A submitter without an assigned manager gets an alert instead.

## Approver Setup

Because approvals route to the submitter's manager, complete these steps so requests reach an approver:

- Assign a manager to each user who submits work for approval.
- Create a custom notification type named `Approver_Not_Configured` in Notification Builder.

## Customization Options

The three flows are active, so approvals work without setup. To change how approvals route, override a flow with your own copy and point Resolve Approval Routing to the process you want it to use.

![Route a Tactic to a Stricter Review](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mktg_all-264-0-0-production-enus/dcafbb0f-f3cb-4957-8896-3608feeef908/images/icon_example.png)

Route a Tactic to a Stricter Review

Northern Trail Outfitters wants extra sign-off on paid ads. You build a two-step legal approval process, modeled on the Route Record for Approval flow. You then override Resolve Approval Routing and set the marketing tactic branch to return the new process. Campaigns and marketing programs keep the default.

Now, when a marketer submits a paid social tactic, it routes to legal for sign-off. When they submit a campaign, it still routes to the submitter's manager.

#### See Also

- [_Salesforce Help:_ Advanced Approvals](https://help.salesforce.com/s/articleView?id=ind.approvals_advanced_approvals.htm&language=en_US)
- [_Salesforce Help:_ Track Your Approvals](https://help.salesforce.com/s/articleView?id=mktg.mktg_pln_oper_manage_approvals.htm&release=264.0.0&type=5 "When you submit a program, campaign, or tactic for approval, it goes to an approver to review before it goes live. You can follow where each request stands from submission to decision, and act on the requests that others send you to approve.")