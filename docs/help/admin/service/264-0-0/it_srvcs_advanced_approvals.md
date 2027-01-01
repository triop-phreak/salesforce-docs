---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 49b0e4b7b980f6c108a0e31b0a083be6123ddba9a54c6baf4dd9c2a5bade3000
title: Advanced Approvals for IT Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/it_srvcs_advanced_approvals.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.it_srvcs_advanced_approvals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c588441d4607a5aec345db4427ba1f6d9392d6c79414b7429cc68cf841878f54
description: Automate and manage complex authorization workflows for key IT service processes, such as incidents, problems, change requests, and releases. Eliminate manual steps and automate the authorization and notification process using sequential, parallel, record-triggered, and autolaunched approval flows.
products:
  - Service Cloud
  - Agentforce IT Service
release: "264"
---
# Advanced Approvals for IT Services

Automate and manage complex authorization workflows for key IT service processes, such as incidents, problems, change requests, and releases. Eliminate manual steps and automate the authorization and notification process using sequential, parallel, record-triggered, and autolaunched approval flows.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with IT Service.</td></tr></tbody></table>

Advanced Approvals uses Flow Orchestrations to create approval workflows. The limitations and best practices for Flow Orchestrations apply to Advanced Approvals. For detailed configuration and setup steps, see [Manage Advanced Approvals in Revenue Cloud](https://help.salesforce.com/s/articleView?id=ind.qocal_advanced_approvals.htm&language=en_US&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_note.png)

Note Though the existing documentation talks about Advanced Approvals in Revenue Cloud, apply the same concepts to IT service objects.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-it_service-264-0-0-production-enus/71b6bfa7-7ab2-466a-81d4-2ba6d2f82bb0/images/icon_example.png)

Example

Scenario: John is a Salesforce admin who wants critical releases at his company to go through an authorization process before they are deployed because they carry a high risk and impact. He decides to use the Advanced Approvals feature to automate the authorization process.

He wants the release to be implemented if it’s approved by a chain of approvers. The request only goes to the next user in the hierarchy if the first user approves it.

He designs a serial approval flow for releases with priority equal to critical which is triggered when the release record is created or updated.

He also adds an action button to Releases so release managers can manually submit approval requests.

Workflow: Jake is a release manager who who creates an IT Release for an emergency change request. If multiple approvers are sent the request simultaneously, Advanced approvals automatically sends approval requests to all stakeholders and creates an approval record for each request. In this case, only a single request is created because the request goes to the next person only after the first person approves it. All approvers also receive notifications via email.

Now, Sara is one of the members who receives an approval request. She logs in to her Approvals app and finds the request in her Approval Work Items. She reviews the request and approves it. Meanwhile, Jake stays updated with the status of the request from the Approval Status field on the release record.

The approval request then goes to Julia, Sara’s manager, who receives an email about the approval request and can approve the request from her Approvals app.

After all the approvers approve the request, Jake proceeds with deploying the release.