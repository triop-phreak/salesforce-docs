---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9d70098640c762facf2d57ff7e1f6727fd5bf7a2f3e6ff48cc23e012b377c558
title: Prerequisites for Setting Up the Service Console for Loyalty Program Member
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/lse_prerequisites_for_setting_up_the_service_console_for_loyalty_program_member.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.lse_prerequisites_for_setting_up_the_service_console_for_loyalty_program_member.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: feef97d67c2998039c972e78504b9a77b85fee9a6e235661aa58aaf263a2ff03
description: Review these prerequisites and considerations to set up and use the Service Console for Loyalty Program Member.
products:
  - Loyalty Management
release: "264"
---
# Prerequisites for Setting Up the Service Console for Loyalty Program Member

Review these prerequisites and considerations to set up and use the Service Console for Loyalty Program Member.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Developer</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty Management Plus or the Loyalty Management - Advanced license enabled</td></tr></tbody></table>

## Setting

To work with the Service Console for Loyalty Program Member, turn on the Service Excellence for Loyalty Program Member in Setup.

## Timeline

- To use the Timeline component, enable Timeline in Setup.
- The console has a preconfigured Loyalty Member Timeline component that shows the engagement interaction records for a loyalty program member.
- To create a custom timeline that shows other loyalty object records, configure the Timeline component included with Service Excellence, and add the component to the Loyalty Program Member record page.

## Record Alerts

Configure record alerts as per your business needs.

## Actions

You must configure actions as per your business needs. See [Create an Actions & Recommendations Deployment](https://help.salesforce.com/s/articleView?id=service.console_lex_guided_action_deployment.htm&type=5&language=en_US).

## Identity Verification

Use a flow to verify the identity:

- Verify Customer Identity flow from Industry Service Excellence
- Verify Identity of Loyalty Program Member flow

To add the Verify Identity of Loyalty Program Member flow to your component, use the Edit Page and select the flow and activate the page. You can also create your own flow by cloning the Verify Customer Identity flow. In Flow Builder, create a flow using the Verify Customer Identity flow template or Verify Identity of Loyalty Program Member template. Next, create a Voice Call Lightning record page. Finally, make the flow available to the Customer Service Representative by adding it to the Voice Call record page or Engagement Interaction in Lightning App Builder.

To customize the Verify Identity of Loyalty Program Member flow, modify the Loyalty Member Verification Process Definition process details and fields. For example, in the Verify Identity of Loyalty Program Member flow, Membership ID is a required field and Email is an optional field. If you want to make Email as a required verifier, you can modify it as a Required Verifier in the Identity Verification Process Field page.

## Engagement Interaction

To create engagement records, configure computer-telephony integration (CTI) systems and Service Cloud Voice for partner telephony (BYOT). See [Salesforce Open CTI](https://help.salesforce.com/s/articleView?id=service.cloud_cti_api_overview.htm&type=5&language=en_US) and [Set Up Service Cloud Voice with Partner Telephony](https://help.salesforce.com/s/articleView?id=service.voice_pt_setup.htm&type=5&language=en_US).