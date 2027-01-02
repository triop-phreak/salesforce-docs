---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 64736981e233e5673f26a18c2a4a0356ac96ca3d1ab3ff55fab3e3ebd1f07c51
title: Plan and Build with Orchestrate (Beta)
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/agentforcevibes/guides/files/afv-orchestrate.md
canonical_url: https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-orchestrate.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 82ebb05017a7d10330207e4282bc36458965b7c8d445475842e1ea2f82f780d1
products:
  - Agentforce
---
# Plan and Build with Orchestrate (Beta)

Use Orchestrate in Agentforce Vibes to break a multi-step development request into tasks, review the plan, and build it. You can track progress and review the file changes for each task before you deploy. To get started, starter prompts are available in the Agenforce Vibes chat panel. 

## How Orchestrate Works

Orchestrate uses your project files and, when relevant, metadata from your connected Salesforce Org to draft a plan. The tasks share the plan's goals and project conventions. Each task lists what it must accomplish and which other tasks it depends on. You approve the plan before Orchestrate starts building.  
Orchestrate can run independent tasks at the same time. A dependent task waits for its prerequisites to finish. Each task that writes files works in a private Git worktree. Build tasks can read metadata from your Org. Deployment requires a separate confirmation.

## Prerequisites

* Set up Agentforce Vibes in Visual Studio Code (VS Code) and open a Salesforce project. See [Set Up Agentforce Vibes](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-user-setup.html).  
* Install Git. Orchestrate can build in projects with or without a Git repository and in projects with uncommitted changes.  
* To use Org metadata or deploy changes, authorize your development Org in your project.

## Create and Approve a Plan

1. In the Agentforce Vibes chat composer, select **Orchestrate** mode labeled Beta).  
2. Describe the goal and the boundaries of the work. For example, try this prompt for a Deal Desk Lightning app. *Build a Deal Desk Lightning app that shows how a discount affects the margin on an Opportunity record. Let sales reps submit the discount for approval. Automatically approve requests that meet our low-risk criteria. Route the other requests to the Deal Desk queue.*  
3. Answer any clarifying questions. For the Deal Desk app, you might specify how to calculate margin, which discounts qualify for automatic approval, and which approval process to use.  
4. Review the plan’s goals and non-goals. The plan lists each task and its acceptance criteria. For a plan with multiple tasks, expand **All files** to see the proposed file changes. Check each task's dependencies and acceptance criteria. For the Deal Desk app, the task that builds the Apex approval logic depends on the task that defines the discount request fields. 
5. If the plan lists tasks for you to review, review them before approval. These commands run automatically in the task's worktree. Ask Orchestrate to revise the plan if a task or check misses a requirement.  
6. When the plan looks good, select **Approve Plan** to start the build.

## Review and Apply Task Changes

1. From **Plans**, open your plan and track task progress. The build can continue in the background while you view another plan.  
2. Your permission settings and verification results determine which task changes Orchestrate applies automatically. For tasks that require review, inspect the file changes and select **Accept** to apply them. Review each task's file changes and compare them with the task's acceptance criteria. In the Deal Desk example, verify that discounts on either side of the threshold follow the intended approval path. If the changes need revision, request changes from the task review.   
3. For each task awaiting review, select **Accept** to apply its changes to your project. If Orchestrate reports that files changed during conflict resolution, review the updated changes before accepting them. If you use Git for the project, commit the changes separately.  
4. When the build finishes, review the changed files and available check results in the plan summary. If chat reports unmet requirements, select **Fix with follow-up work** to address them, or select **Continue to deployment** to proceed with the current changes. Before deployment starts, review the preview and confirm..

## Deploy to Your Development Org

1. For plans with Salesforce components, select **Deploy to org** in the plan overview or **Deploy changes to org** in chat.   
2. Review the deployment results and investigate any failures. In chat, guide Orchestrate to resolve deployment issues and run any tests for your changes that didn’t run during deployment.


## Troubleshoot an Orchestrate Plan

### Find or Approve a Plan

If you can't find a plan in **Plans**, open the Salesforce project where you created it.  
If approval returns the plan to draft and names a file that changed, wait for the file to finish updating. Save your project files and select **Approve Plan** again.

### Check Slow or Failed Setup

A task with the status **Running setup…** can be preparing its own workspace or downloading dependencies. The completed task count can stay the same during setup, and each task can run its own setup. Open the active task to see what it's doing. If setup is waiting for approval, review the commands and permissions before you select **Run setup**.  
If setup fails, check the failed command and its error message. For a temporary network error, check your connection and select **Retry setup**. If setup reports a missing tool, install it and follow the task's instructions to make it available to VS Code before retrying.

### Recover from a Task Timeout

If tasks stay queued after a timeout, open the task that reported the timeout. Tasks that depend on it wait for it to complete. Select **Try again** if the task offers it, or follow the recovery action in the task details.  
If a task reports an Org authorization error, check that you're connected to the intended Org and reauthorize it if Agentforce Vibes prompts you.

### Fix a Failed Deployment

After the build tasks finish, check the plan's deployment results to verify that the changes reached your Org. If deployment failed, open its error details. Select **Investigate in chat** if available. Review any proposed follow-up tasks or use the next action the investigation offers.  
If deployment failed because of Apex test coverage, add tests for uncovered code and run the relevant tests. Review and apply the follow-up changes, then deploy again and check the latest result for the target Org. See [Test Your Salesforce DX Project](https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-testing.html).  
For persistent errors, record the plan and task names, the exact error message, and your Agentforce Vibes extension version and send us feedback on our Github feedback link. See [Debug Logging](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-debug-logging.html).

## Considerations

* Orchestrate is a beta feature. Behavior and settings can change before general availability.  
* If your org reaches its daily free allowance during a build, Orchestrate can continue automatically on your org’s paid tier when eligible.  
* Review generated code and metadata for correctness, security, and Salesforce governor limits. Add or adjust tests to cover edge cases.  
* For information about data handling and review responsibilities, see [Trust and Verification](https://developer.salesforce.com/docs/platform/agentforcevibes/guide/afv-trust.html).
