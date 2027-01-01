---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1a17a0e644d43f2037750fb30b70fdd8331aaef7064b1be46beb9c29d66e8e3d
title: CMS Workflows and Approvals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_workflows.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_workflows.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b335938ae66809f6a990ad844997b09cfdb1b4027a6bc0910e39f64d05a76c81
description: Your CMS workspace grows and changes with time, which makes role-based workflows useful and sometimes necessary. Workflows allow content creators to request an approval, translation, or anything else you can dream up, directly from a content item and send that request directly to the relevant user. The workflow captures a full audit trail of each assigned or completed step. With workflows, you always know where you are in the process and who’s responsible for the next step.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# CMS Workflows and Approvals

Your CMS workspace grows and changes with time, which makes role-based workflows useful and sometimes necessary. Workflows allow content creators to request an approval, translation, or anything else you can dream up, directly from a content item and send that request directly to the relevant user. The workflow captures a full audit trail of each assigned or completed step. With workflows, you always know where you are in the process and who’s responsible for the next step.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Workflows are built on Flow Orchestrations and appear in your enhanced CMS workspaces. Content authors are often responsible for creating and editing content items, but frequently require managerial review and approval before the content can be published. Workflows appear as a component on your CMS content items and allow content authors to automate workflows. If users want to create unique workflows or edit existing ones, the flows are managed and created in Flow Builder.

- **[Enable CMS Workflows](https://help.salesforce.com/s/articleView?id=xcloud.cms_workflows_enable.htm&release=264.0.0&type=5)**  
    With workflows you can attach your approvals and other business processes directly to CMS content items. Access workflows from your content items and variants, and create a full audit trail that you can refer to later. Workflows and Approvals are automatically turned on in all CMS enhanced workspaces.
- **[Building Blocks of a CMS Workflow](https://help.salesforce.com/s/articleView?id=xcloud.cms_workflows_building_blocks.htm&release=264.0.0&type=5)**  
    CMS workflows are built on Flow Orchestrations that use common flow and orchestration elements in addition to process and step types that are unique to CMS.
- **[Use Workflows in CMS](https://help.salesforce.com/s/articleView?id=xcloud.cms_workflows_access.htm&release=264.0.0&type=5)**  
    Workflows are built on Flow Orchestration and with them you can create processes that are attached to CMS content items. From a content item, launch a ready to use flow such as an approval, a translation, or another process that you can create from scratch. Modify workflows in Flow Builder and create multiple, selectable workflows for various use cases.
- **[Anatomy of the Basic Approval Request Workflow](https://help.salesforce.com/s/articleView?id=xcloud.cms_workflows_basic_approval.htm&release=264.0.0&type=5)**  
    Workflows and approvals are built using Flow Orchestration technology. Salesforce Flow Orchestration was created so you can quickly create sophisticated, multi-user, multi-step automated business processes without code. Enhanced CMS workspaces include a pre-existing approval workflow that you can use to get started.