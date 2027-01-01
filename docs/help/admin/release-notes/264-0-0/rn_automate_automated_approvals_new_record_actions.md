---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d59ec1dc40b3436c14f5e4df655202d54a4849cc8bbaf2c42982a8ee1407fab
title: Debug, Suspend, and Resume Flow Approval Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_automate_automated_approvals_new_record_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_automated_approvals_new_record_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9e138f23a99fc074433e94b25a41f5d7dca73cb5c1bd8ec4d1a1644ed156115
description: Approval admins can now suspend, resume, and debug approval submissions and their associated orchestration runs. Suspending and resuming gives you greater control over in-progress approval submissions. The Debug action provides run-specific diagnostic information for in-progress, suspended, and errored approval submissions.
products:
  - Cross Cloud
release: "264"
---
# Debug, Suspend, and Resume Flow Approval Processes

Approval admins can now suspend, resume, and debug approval submissions and their associated orchestration runs. Suspending and resuming gives you greater control over in-progress approval submissions. The Debug action provides run-specific diagnostic information for in-progress, suspended, and errored approval submissions.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, Einstein 1 Editions, Agentforce 1 Editions, and Developer editions. Flow Approval Processes is also supported in Government Cloud and Government Cloud Plus.

**When:** This change is available starting the week of October 5, 2026.

**Who:** To suspend or resume an approval submission from the Approvals app, you need the Approval Admin user permission. To use the Debug action from the Approvals app, you also need the Manage Flow user permission and read access to the Flow Interview object.

From an orchestration run list view, you can suspend or resume orchestration runs associated with a flow approval process. To run these actions, you need the Manage Orchestration Runs permission or the Manage Orchestration Instances and Work Items permission. The Debug action also requires the View Orchestrations in Automation App or Manage Flow permission and read access to the Flow Interview object. The Debug action is available only when the orchestration run has an associated paused or errored flow interview.

**Why:** Previously, these actions weren't available for approval submissions and their associated orchestration runs. Manually suspending or resuming these processes wasn't possible. Other than an email with error details, you had no way to diagnose issues with errored orchestration runs associated with approval submissions. Investigating required opening the underlying flow approval process in Flow Builder, without the context of the specific orchestration run that failed.

**How:** In the Approvals app, click the **Manage All Pending Approval Submissions** tile. The Pending Approval Submissions list view shows only in-progress submissions. To access suspended or errored submissions, open the **All Approval Submissions** list view. From the dropdown on an approval submission, or from within an approval submission record, select an action based on the submission's status.

 
| Status | Available Actions |
| --- | --- |
| In Progress | Debug, Suspend |
| Suspended | Debug, Resume |
| Error | Debug, Resume |

When you select **Debug**, the flow approval process opens in Flow Builder in a new browser tab. The Debug pane opens to the Details tab, showing processing details for the orchestration run up to the point when you selected Debug. For errored approval submissions, the details also include information about the error the orchestration run encountered.

![Flow Builder showing a suspended flow approval process in Debug mode](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-release-notes-salesforce_release_notes-264-0-0-production-enus/955932c5-3443-48ff-aa3e-90e2abd18fac/salesforce_release_notes/images/automate/264_rn_automate_debug_flow_approval_process.png)

To access these actions from an orchestration run list view, from App Launcher, find and select **Orchestration Runs**. From the dropdown on an orchestration run associated with an approval submission, select **Debug**, **Suspend**, or **Resume** based on the run's status.