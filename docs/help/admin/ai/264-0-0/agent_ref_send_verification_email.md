---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ef67ca1cc73d6dadd78a27d3fa7aae34f39303d4daf00fd3014165c1e5659f51
title: Sales | Send Verification Email
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ai/264-0-0/agent_ref_send_verification_email.md
canonical_url: https://help.salesforce.com/s/articleView?id=ai.agent_ref_send_verification_email.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 395dc596397f02061bae1dd56205d6ce0de87e42a5d67e27ebac91ad9bf6a1f3
description: Generates and sends a verification code to a prospect’s email address to verify them.
products:
  - Agentforce
  - Cross Cloud
release: "264"
---
# Sales | Send Verification Email

Generates and sends a verification code to a prospect’s email address to verify them.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Foundations or <strong>Agentforce 1</strong> Editions</td></tr></tbody></table>

| User Permissions Needed |
| --- |
| Set Up Inbound Lead Generation |
| Inbox Scheduling Proxy Users |
| See [Common User Access for Standard Agent Actions](https://help.salesforce.com/s/articleView?id=ai.agent_actions_common_perms.htm&type=5&language=en_US). |

## Action Details

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col style="width:50%"> <col style="width:50%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">API Name</td><td class="slds-cell-wrap" style="vertical-align:top;">SendVerificationEmail</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action Type</td><td class="slds-cell-wrap" style="vertical-align:top;">Flow</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Reference Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Send Verification Code</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Does this action execute one or more prompt templates?</td><td class="slds-cell-wrap" style="vertical-align:top;">No</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Required Setup</td><td class="slds-cell-wrap" style="vertical-align:top;">One-time password authentication must be enabled in Inbound Lead Generation.</td></tr></tbody></table>

## Guidelines and Considerations

- Customer verification is optional during inbound lead generation.