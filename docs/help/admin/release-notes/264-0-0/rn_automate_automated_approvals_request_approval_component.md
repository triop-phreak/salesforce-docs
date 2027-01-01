---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3d1b4b46b5489593b26f8e000d3648f157de63c2a93109cae597f4f1be1ea871
title: Add Multiple Flow Approval Processes to a Record with the Request Approvals Component
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_automated_approvals_request_approval_component.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_automated_approvals_request_approval_component.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 623255a9d53998bbe71f97bad9440173347630e97f77295b6407c7d45cddd2f1
description: Give submitters up to 10 autolaunched flow approval processes to select from with the Request Approvals component. The Request Approvals component works in both Lightning App Builder and Experience Builder.
products:
  - Cross Cloud
release: "264"
---
# Add Multiple Flow Approval Processes to a Record with the Request Approvals Component

Give submitters up to 10 autolaunched flow approval processes to select from with the Request Approvals component. The Request Approvals component works in both Lightning App Builder and Experience Builder.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, Einstein 1 Editions, Agentforce 1 Editions, and Developer editions.

**Who:** To customize record page layouts, Lightning App Builder requires that you have the Customize Application permission. To customize an object detail page, Experience Cloud requires you to be a member of the site and have the Create and Set Up Experiences permission, or be a member of the site and an experience admin.

**How:** In Lightning App Builder, add the Request Approvals component to a record page layout. In Experience Builder, add the Request Approvals component to an object detail page.

In the Request Approvals property panel, click **\+ Add Flow Approval Process**. For each flow approval process, enter a label to identify the flow approval process to users. To prevent submitters from adding comments to their submission, select **Hide submitter comments**. To require submitters to select an approver, select **Require the submitter to select an approver**. To view or edit the configuration for a flow approval process, click its label.

#### See Also

- [_Salesforce Help_: Configure Multiple Flow Approval Processes for a Record Page](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_request_approvals_component.htm&type=5&language=en_US)
- [_Salesforce Help_: Configure Multiple Flow Approval Processes for an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=platform.automate_automated_approvals_deploy_request_approvals_component_to_site.htm&type=5&language=en_US)