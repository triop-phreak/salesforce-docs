---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8f0f4803fde99d3206272e0c4840cf6a19d9321ed437249f95a483a93b2f0012
title: Setting Up Enablement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_setup_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_setup_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 800646056d6800bb013536123796daf5d62150b419e14d7faa673cba5623297c
description: Before you can start creating and completing Enablement programs, Salesforce admins must complete some setup steps. Review Enablement roles and assign appropriate permissions for building and completing programs. For sales programs in Lightning Experience, you can set up Einstein Conversation Insights (ECI) so that Enablement admins can add conversation-based outcomes and milestones.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Setting Up Enablement

Before you can start creating and completing Enablement programs, Salesforce admins must complete some setup steps. Review Enablement roles and assign appropriate permissions for building and completing programs. For sales programs in Lightning Experience, you can set up Einstein Conversation Insights (ECI) so that Enablement admins can add conversation-based outcomes and milestones.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Einstein 1 Sales Edition</strong> Editions for an additional cost</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement Lite is available with Sales in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Partner Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions for an additional cost. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;language=en_US" target="_blank">supported PRM add-on license</a> is required.</td></tr></tbody></table>

- **[Enablement Data Model](https://help.salesforce.com/s/articleView?id=sales.enablement_data_model.htm&release=264.0.0&type=5)**  
    Enablement objects define measures, programs, and program items (also called program tasks), such as outcomes, milestones, and exercises. These objects also track progress that users make through a program and its items.
- **[Trying Sales Programs for Free with Enablement Lite](https://help.salesforce.com/s/articleView?id=sales.enablement_lite.htm&release=264.0.0&type=5)**  
    In Sales only, you can turn on Enablement for free, with a limited number of programs and users. With Enablement Lite, you can experiment with programs, outcomes, milestones, measures, and exercises for sales users in Lightning Experience. Integrate these free capabilities into your Enablement team’s definition and rollout strategy.
- **[Enablement Compatibility with Other Products and Environments](https://help.salesforce.com/s/articleView?id=sales.enablement_compatibility.htm&release=264.0.0&type=5)**  
    Enablement Lite, full Enablement, and Partner Enablement functionality is compatible with other products and environments, including Government Cloud Plus and Industries solutions, with some limitations.
- **[Considerations for Setting Up Enablement](https://help.salesforce.com/s/articleView?id=sales.enablement_setup_considerations.htm&release=264.0.0&type=5)**  
    If you’re a Salesforce admin, review considerations about Enablement before setting up the product for your users.
- **[Enablement Team Roles and Responsibilities](https://help.salesforce.com/s/articleView?id=sales.enablement_roles.htm&release=264.0.0&type=5)**  
    Multiple disciplines collaborate to define, build, and track Enablement programs. Identify colleagues who can take on these roles so that your Salesforce admin can assign permissions appropriately.
- **[Enablement Permission Set Groups, Permission Sets, and Permissions](https://help.salesforce.com/s/articleView?id=sales.enablement_permissions.htm&release=264.0.0&type=5)**  
    Enablement includes default permission set groups based on team member roles. The permission set groups include default permission sets based on tasks that people in those roles complete. The permission sets include individual user permissions and object permissions.
- **[Assign Permissions to Your Enablement Team](https://help.salesforce.com/s/articleView?id=sales.enablement_setup_assign_perms.htm&release=264.0.0&type=5)**  
    Assign permissions to Enablement team members and users for managing programs, managing content, and taking programs. Give access to Enablement admins to access objects and fields when creating measures. Some options and settings are different depending on whether you’re working with Enablement Lite, full Enablement, or Partner Enablement programs.
- **[Set Up Einstein Conversation Insights for Enablement](https://help.salesforce.com/s/articleView?id=sales.enablement_setup_eci.htm&release=264.0.0&type=5)**  
    In full Enablement programs, you can add conversation-based outcomes and milestones. To get started, set up Einstein Conversation Insights (ECI) for use with Enablement. The full Enablement add-on license includes ECI. If your Enablement team wants to influence users to say key phrases during their calls, set up and define custom ECI Call Insights. Setting up ECI is also a prerequisite for using Einstein Coach in Enablement programs to generate feedback for reps’ sales pitches.
- **[Refresh the Enablement Reports and Dashboard](https://help.salesforce.com/s/articleView?id=sales.enablement_analytics_refresh.htm&release=264.0.0&type=5)**  
    Enablement includes prebuilt reports and dashboards for tracking program performance and progress. Different reports and dashboards are available depending on whether you’re using Enablement Lite, full Enablement, or Partner Enablement. For all program types, you can make sure that your Enablement team can access the latest version of prebuilt analytics by refreshing the reports and dashboards in Setup. If your Enablement team has customized any of the prebuilt reports or dashboards, take care that you don’t override those customizations.
- **[Manage Notifications for Enablement Programs, Outcomes, and Milestones](https://help.salesforce.com/s/articleView?id=sales.enablement_notifications.htm&release=264.0.0&type=5)**  
    Help your company’s Enablement rollout run smoothly by encouraging users to take and complete programs on time. Notify users when a program is assigned or when they self-enroll in a program, and send congratulations when programs are completed. Remind users when they haven’t started taking a program they enrolled in. Nudge users when a program, outcome, or milestone is due soon. Manage notifications separately for sales programs in Lightning Experience and partner programs in Experience Cloud sites.
- **[Sandbox Support for Enablement](https://help.salesforce.com/s/articleView?id=sales.enablement_sandbox.htm&release=264.0.0&type=5)**  
    Enablement Lite, full Enablement, and Partner Enablement functionality is available in sandboxes with some limitations.
- **[Set Up a Sandbox for Testing Enablement Measures Built on Einstein Conversation Insights](https://help.salesforce.com/s/articleView?id=sales.enablement_setup_eci_sandbox_setup.htm&release=264.0.0&type=5)**  
    Some additional steps are required if your Enablement admins want to test full Enablement programs that use Einstein Conversation Insights (ECI) measures in a sandbox. Enablement testing is supported in full sandboxes only.
- **[Show or Hide Confetti When Users Complete Assigned Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_confetti.htm&release=264.0.0&type=5)**  
    For Enablement Lite or full Enablement programs, you can add some extra celebration when an Enablement user completes a program. Salesforce admins can specify whether animated confetti plays on screen in the Guidance Center.