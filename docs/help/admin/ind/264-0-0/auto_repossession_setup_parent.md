---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 09dafc624ece7260b1a05a3c6432a9a0b4a7fb0e4a045982384ae4171561226e
title: Set Up Repossession Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_repossession_setup_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_repossession_setup_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c7ae3437ec1380ddab927090d80d3a62b6077483d555730932f3acf2a55c78ca
description: Complete these setup tasks in order before specialists work Repossession records. Turn on the feature, assign permission sets, and configure the decision table, milestones, and record pages.
products:
  - Automotive
release: "264"
---
# Set Up Repossession Management

Complete these setup tasks in order before specialists work Repossession records. Turn on the feature, assign permission sets, and configure the decision table, milestones, and record pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Complete this setup in Automotive Cloud before specialists work Repossession records. Setup turns on the feature and its components, grants the permissions specialists and reviewers need, defines the notice rules that drive compliance milestones, and adds the components that surface milestones and timelines on the records people work.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)

Note To use Collection Plans and the built-in guided experience, also enable Collections and Recovery and assign its permission sets. See [Collections and Recovery in Salesforce](https://help.salesforce.com/s/articleView?id=ind.collections.htm&type=5&language=en_US).

## Setup tasks, in order

1. Review the features to turn on and the permission sets to assign. See [Prerequisites for Repossession Management](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_prerequisites.htm&type=5&language=en_US) and [Permissions for Repossession Management](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_permissions.htm&type=5&language=en_US).
2. Enable Repossession Management and its components, and assign persona permission sets. See [Enable Repossession Management in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_enable.htm&type=5&language=en_US).
3. Configure notice rules in the Repossession Notice Rule Eligibility decision table. See [Configure Repossession Notice Rules](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_configure_notice_rules.htm&type=5&language=en_US).
4. Add Milestone Type values on the Collection Plan Milestone object. See [Add Milestone Type Values for Collection Plan Milestones](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_milestone_type_values.htm&type=5&language=en_US).
5. Assign icons to the Collection Plan milestone types. See [Assign Icons to Collection Plan Milestone Types](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_assign_milestone_icons.htm&type=5&language=en_US).
6. Add the Milestone component to the Collection Plan record page, and activate the milestone-creation, record-alert, and milestone-expiry flows for repossession notices. See [Add the Milestone Component to the Collection Plan Record Page](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_milestone_component.htm&type=5&language=en_US), [Activate the Milestone Creation and Record Alert Flows for Repossession Notices](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_activate_milestone_creation_flows.htm&type=5&language=en_US), and [Activate the Milestone Expiry Flows for Repossession Notices](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_activate_milestone_expiry_flows.htm&type=5&language=en_US).
7. Activate the Promise-to-Pay hold flow and the approval submission flow for Repossession Items, then add timelines to the repossession record pages. See [Activate the Promise-to-Pay Hold Flow for Repossession Items](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_activate_ptp_hold_flow.htm&type=5&language=en_US), [Activate the Approval Submission Flow for Repossession Items](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_activate_approval_flow.htm&type=5&language=en_US), and [Add a Timeline to a Repossession Record Page](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_timeline.htm&type=5&language=en_US).
8. Add the Repossession Assessment Panel to the Repossession record page, and set its common and item-level filters to your assessment templates. See [Add the Assessments Component to the Repossession Record Page](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_assessments_component.htm&type=5&language=en_US).

1. **[Prerequisites for Repossession Management](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_prerequisites.htm&release=264.0.0&type=5)**  
    Review the features you must enable and the permissions you must assign to use Repossession Management.
2. **[Enable Repossession Management in Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_enable.htm&release=264.0.0&type=5)**  
    Turn on Repossession Management so users can work Repossession and Repossession Item records.
3. **[Permissions for Repossession Management](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_permissions.htm&release=264.0.0&type=5)**  
    Assign the Industries Repossession Management permission set to every user for baseline access, then clone it and enable a system permission for each repossession persona.
4. **[Configure Repossession Notice Rules](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_configure_notice_rules.htm&release=264.0.0&type=5)**  
    Define your organization's notice requirements as rows in the Repossession Notice Rule Eligibility decision table so the compliance framework can determine which notices a repossession requires.
5. **[Add Milestone Type Values for Collection Plan Milestones](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_milestone_type_values.htm&release=264.0.0&type=5)**  
    Add picklist values on the Milestone Type field before you can assign icons or let compliance automation create milestones.
6. **[Assign Icons to Collection Plan Milestone Types](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_assign_milestone_icons.htm&release=264.0.0&type=5)**  
    Assign an icon to each Collection Plan milestone type so notice milestones are recognizable on the collection plan.
7. **[Add the Milestone Component to the Collection Plan Record Page](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_milestone_component.htm&release=264.0.0&type=5)**  
    Give specialists an at-a-glance view of repossession-notice milestones directly on the Collection Plan.
8. **[Activate the Milestone Creation and Record Alert Flows for Repossession Notices](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_activate_milestone_creation_flows.htm&release=264.0.0&type=5)**  
    Clone and activate the reference flows that create Collection Plan and Financial Account Milestones from repossession notice logs, and that alert on missing notices.
9. **[Activate the Milestone Expiry Flows for Repossession Notices](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_activate_milestone_expiry_flows.htm&release=264.0.0&type=5)**  
    Clone and activate the reference flows that automatically expire Collection Plan Milestones and Financial Account Milestones, and set the expiry offset for your business.
10. **[Activate the Promise-to-Pay Hold Flow for Repossession Items](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_activate_ptp_hold_flow.htm&release=264.0.0&type=5)**  
    Clone and activate the reference flow that automatically places a repossession item on hold when a promise to pay is created against its collection plan.
11. **[Activate the Approval Submission Flow for Repossession Items](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_activate_approval_flow.htm&release=264.0.0&type=5)**  
    Clone the reference flow that submits repossession items for approval, and wire it into an approval process so managers can review and decide on repossession requests.
12. **[Add a Timeline to a Repossession Record Page](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_timeline.htm&release=264.0.0&type=5)**  
    Add the matching timeline configuration to each record page. The Repossession timeline and the Repossession Item timeline show different information.
13. **[Add the Assessments Component to the Repossession Record Page](https://help.salesforce.com/s/articleView?id=ind.auto_repossession_add_assessments_component.htm&release=264.0.0&type=5)**  
    Give specialists the panel where they add and complete pre-repossession assessments, and point it at the assessment templates that apply to the whole Repossession and to each vehicle.