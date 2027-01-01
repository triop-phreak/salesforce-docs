---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 08a5780173862785c2771234fb8f002193db14e033106dc9eb00997c2360a9b7
title: Let Users Respond to Classic Approval Process Requests from Your Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/approvals_homepage.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.approvals_homepage.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6124793cec697e3f6a74abb995ef3a65327c473d43c0359407407b2d0b6dc2ea
description: Give your users an instant view of their approval requests from classic approval processes by customizing the Home page or navigation bar.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Let Users Respond to Classic Approval Process Requests from Your Org

Give your users an instant view of their approval requests from classic approval processes by customizing the Home page or navigation bar.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class="" id="approvals_homepage__d6084e54"><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_important.png)

Important Try [Flow Approval Processes](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals.htm&release=264.0.0&type=5 "As your company grows, so does the complexity of your approvals, often requiring input from multiple people in different departments across different time zones. This complexity can mean that you spend more time waiting for each person to complete their review in the right order. Flow Approval Processes helps you coordinate multistep reviews that involve users, systems, and conditional paths."), a modern alternative to Classic Approval Processes. This new feature provides a more flexible, user-friendly flow-based interface, and it can trigger on record changes, supporting Apex extensibility and detailed logging for compliance and audit trails. It supports dynamic routing based on data and business rules, unlike Classic Approval Processes, which are tied to specific objects and offer limited support for processes by using conditions. With Flow Approval Processes, you can monitor submitted records and quickly identify bottlenecks, giving you unprecedented visibility into approval workflows. And, like Classic Approval Processes, Flow Approval Processes don’t consume automation credits or orchestration runs.

Lightning Experience:

- Add the Items to Approve component to the appropriate Lightning Home pages.
    
    This component is available only for Home pages. To add it to a Home page, use the Lightning App Builder in Setup.
- Add the Approval Requests navigation item to the appropriate Lightning apps.
    
    This item is available only for Lightning apps. To add it to a Lightning app, use the App Manager in Setup.

Salesforce mobile app:

Add the Approvals item to the navigation items of any Lightning app.

Salesforce Classic:

Add the Items to Approve related list to the appropriate home page layouts.

#### See Also

- [Make Autolaunched Flow Approval Processes Available to Users](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_allow_users_to_submit_approval.htm&release=264.0.0&type=5 "Approvals based on an active, record-triggered flow approval process automatically run when a record is added or updated and meets the flow approval process’s entry criteria. However, approvals based on an active, autolaunched flow approval process aren’t run automatically. Before a user can manually submit an approval, create a button that calls an active autolaunched flow approval process and add the button to the relevant record page.")
- [Create Lightning Apps](https://help.salesforce.com/s/articleView?id=platform.apps_lightning_create.htm&language=en_US)
- [Set Up the Lightning Experience Home Page](https://help.salesforce.com/s/articleView?id=xcloud.admin_home_lex_intro.htm&language=en_US)
- [Salesforce Classic Home Tab Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_homepage.htm&language=en_US)
- [Prepare Your Org for Classic Approval Processes](https://help.salesforce.com/s/articleView?id=platform.approvals_prep_org.htm&release=264.0.0&type=5 "Make sure that your users can submit their records for approval using classic approval processes, and consider how you can make it easy for approvers to respond to approval requests.")