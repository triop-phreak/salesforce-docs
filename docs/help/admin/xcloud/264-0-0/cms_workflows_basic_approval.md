---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 477415eff57f762ada162367c4f16d07fddc568309a9a3293ffaab66aee6673a
title: Anatomy of the Basic Approval Request Workflow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/cms_workflows_basic_approval.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.cms_workflows_basic_approval.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37587cabc3944d5a0ea9d5155de741264125e3db08f988caa25651e946f5cc95
description: Workflows and approvals are built using Flow Orchestration technology. Salesforce Flow Orchestration was created so you can quickly create sophisticated, multi-user, multi-step automated business processes without code. Enhanced CMS workspaces include a pre-existing approval workflow that you can use to get started.
products:
  - Salesforce CMS
  - Cross Cloud
release: "264"
---
# Anatomy of the Basic Approval Request Workflow

Workflows and approvals are built using Flow Orchestration technology. Salesforce Flow Orchestration was created so you can quickly create sophisticated, multi-user, multi-step automated business processes without code. Enhanced CMS workspaces include a pre-existing approval workflow that you can use to get started.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

The workflow uses CMS Role-Based Interactive, CMS Modification Status, and CMS Publication Readiness steps. CMS Modification Status and CMS Publication Readiness are background steps that lock or unlock content edits and set a publication readiness flag, respectively. CMS Role-Based Interactive steps are similar to standard interactive steps, except that they’re specialized to include CMS roles. You can learn more about standard step types at [Flow Orchestration Resource: Step](https://help.salesforce.com/s/articleView?id=platform.orchestrator_ref_resources_step.htm&type=5&language=en_US).

## Initiate Content Review Request

The first stage sets the workflow in motion. It begins when a user requests an approval from the content detail page of a CMS content item. It consists of three steps: Prevent Content Publication, Allow Content Edits, and Submit Review Request.

- Prevent Content Publication: A background step that prevents the associated content from being published for the duration of the workflow.
- Allow Content Edits: A background step that allows content edits during the current step.
- Submit Review Request: An interactive step that surfaces the CMS: Submit Content for Review screen flow. The screen flow presents a feedback field where content authors can provide context for the review. When they submit, the review request is sent to the reviewer group.

## Review Content

The Review Content stage has three steps: Prevent Content Modifications, Approve or Request Revision, and Withdraw Review Request. The last two steps include variable fields where you can specify the targeted groups or users to receive review requests or allow to withdraw reviews. You can’t publish during the Review Content stage.

- Prevent Content Modifications: A background step that prevents the associated content from being edited until edits are allowed in a later step.
- Approve or Request Revision: An interactive step that shows the CMS: Review Content screen flow and directs the request to the Content Manager role for review. The screen includes a review request that’s sent to your content reviewers. From the screen flow, the assigned reviewer can review the content, provide feedback, and either approve the content or request a revision. If they approve the content, the workflow moves to the Content Ready for Publication stage. If they request a revision, the workflow moves to the Revise Content stage.
- Withdraw Review Request: An interactive step using the CMS: Withdraw Review Request screen flow. It allows the submitter to withdraw their review from consideration and submit the review again later. If a review is withdrawn, the content is sent to the Revise Content stage.

## Revise Content

Revise Content is an optional step that runs only if the content author withdraws the review or the reviewer finds an issue and wants the content author to fix it. The two steps are: Allow Content Modification and Revise and Resubmit Content.

- Allow Content Modification: A background step that uses the same step type from the earlier Allow Content Edits step in the first stage. When the reviewer requests a revision, the content is made editable so the requester can go back and make the requested changes.
- Revise and Resubmit Content: An interactive step that shows the CMS: Submit Content for Review screen flow and directs the revision request to the Content Author role. Optionally, provide feedback to include with the revision request.

## Ready Content for Publication

The Ready Content for Publication stage occurs when the review is approved, regardless of the number of revisions it’s been through. It consists of two steps: Approved Content and Allow Content Publication.

- Approved Content: An interactive step that surfaces the CMS: Notify Content Author screen flow and notifies the Content Author role that the review is complete. Any feedback attached to the notification is also included.
- Allow Content Publication: A background step allows publication. Upon completion, the workflow is done and returns to the Initiate Content Review Request screen where a new workflow can be started.

## Included Flows

 
| Flow Label | Description |
| --- | --- |
| Basic Approval Request | Lets a content author submit a content variant for content manager review and allows for content variant revisions before the content manager approves for publication. |
| CMS: Check Whether Any Step is Completed | Determines whether either of two specified steps in a stage have been completed. |
| CMS: Withdraw Review Request | Lets a content author withdraw a review request in order to edit the underlying content variant. |
| CMS: Review Content | Lets a content manager conditionally view a content author's feedback, provide revision comments, and approve or request revisions of a content variant. |
| CMS: Submit Content for Review | Lets a content author conditionally view a reviewer's feedback, provide revision comments, and submit a content variant for review. |
| CMS: Notify Content Author | Notifies the content author that their content variant is approved, and allows the content author to conditionally view the final feedback for the content variant. |

#### See Also

- [Building Blocks of a CMS Workflow](https://help.salesforce.com/s/articleView?id=xcloud.cms_workflows_building_blocks.htm&release=264.0.0&type=5 "CMS workflows are built on Flow Orchestrations that use common flow and orchestration elements in addition to process and step types that are unique to CMS.")