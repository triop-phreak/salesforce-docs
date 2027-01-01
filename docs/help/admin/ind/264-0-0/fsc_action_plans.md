---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7833d4adb508fb85d2c2f9bb8a3e1f81895c7bcef00788bf44031b4091a2bc1f
title: Action Plans
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_action_plans.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 198077a644be105ea4a67c8c5ee4ea919e97143904693a1832f200acf62008ee
description: An action plan defines the tasks and other items needed to complete a business process. Each task has a priority, a number of days in which it must be completed, and a person who is responsible. Action plans are created from action plan templates, which allow you to capture repeatable tasks. Users see the tasks assigned to them through task lists and views. Users record task status information using the standard interfaces for tasks or the Action Plan details view. Target records, such as accounts or contacts, also show lists of related action plans.
products:
  - Manufacturing
release: "264"
---
# Action Plans

An action plan defines the tasks and other items needed to complete a business process. Each task has a priority, a number of days in which it must be completed, and a person who is responsible. Action plans are created from action plan templates, which allow you to capture repeatable tasks. Users see the tasks assigned to them through task lists and views. Users record task status information using the standard interfaces for tasks or the Action Plan details view. Target records, such as accounts or contacts, also show lists of related action plans.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Government Cloud with Lightning Scheduler, Health Cloud, Manufacturing Cloud, Nonprofit Cloud, and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=action_plans_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

Here are a couple of examples of how different clouds can implement action plans:

- In Financial Services Cloud, create an action plan template for financial plan review meetings with clients. For such engagements, wealth managers need to set up a meeting in advance, collect financial documentation, and review the documentation. You set up this action plan template once, and update it as your understanding of the repeatable tasks refines over time. Then, when wealth managers need review meeting with clients, you can create an action plan based on the template. You don’t have to worry about all the appropriate tasks getting created because those tasks are defined in the template.
- In Public Sector Solutions, create an action plan template for vetting procedures that are required before rolling out an offer to a recruitment candidate. In vetting procedures, recruiters or HR specialists need to scrutinize personal information, such as conduct background checks, medical examinations, and review findings. Set up an action plan template for a procedure. Then, as new candidates require vetting, create an action plan based on the template, ensuring that all necessary tasks such as information collection and background checks are systematically addressed.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-action_plans-264-0-0-production-enus/e68a87d6-2132-4c75-88b6-1804ce989254/images/icon_note.png)

Note Looking for sales action plans? See [Sales Action Plans](https://help.salesforce.com/s/articleView?id=sales.sales_action_plans.htm&type=5&language=en_US).

- **[Action Plans Editions](https://help.salesforce.com/s/articleView?id=ind.action_plans_editions_permissions.htm&release=264.0.0&type=5)**  
    Review the supported products and editions for Action Plans.
- **[Action Plans Data Model](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_data_model.htm&release=264.0.0&type=5)**  
    You can create an action plan template and its generated action plans for various objects, depending on the products and licenses available in your org. You can also create them for custom objects that have Activities enabled.
- **[Which Features Work with Action Plans?](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_admin_standard_features_support.htm&release=264.0.0&type=5)**  
    Your users interact with action plans using standard features.
- **[Action Plan Lightning Components](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_admin_lightning_components.htm&release=264.0.0&type=5)**  
    Put action plans in front of your users by including Lightning components in the user console.
- **[Set Up Action Plans](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_admin_setup.htm&release=264.0.0&type=5)**  
    To enable Action Plans, add Action Plan Templates to the navigation bar of relevant apps and update affected Lightning pages to include action plans.
- **[Work with Action Plans and Templates](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_considerations_for_using.htm&release=264.0.0&type=5)**  
    Discover the information you need when working with action plans effectively and efficiently.
- **[Update API Implementations of Action Plans](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_update_api_implementations.htm&release=264.0.0&type=5)**  
    In Summer ’19, Action Plans expanded object support to more standard and custom objects. If your API implementation of Action Plans references `TargetId` and assumes it’s an account record, you must update your code.
- **[Copy and Distribute Action Plan Templates](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_admin_distribute_templates.htm&release=264.0.0&type=5)**  
    Create an action plan template based on an existing one by cloning it. Share action plan templates between organizations by packaging them.
- **[Set Up Action Plans in Experience Cloud Sites](https://help.salesforce.com/s/articleView?id=ind.fsc_action_plans_community_access.htm&release=264.0.0&type=5)**  
    Create and assign a community user profile and a permission set that give Experience Cloud site users access to action plans. Then, add action plans to your site's home page and record detail pages.