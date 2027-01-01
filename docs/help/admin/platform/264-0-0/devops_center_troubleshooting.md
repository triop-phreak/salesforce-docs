---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da4c25c66cd4f88dfb1f4119b18345e8e186e5efadd7c787a2025a50654e1ef5
title: Troubleshoot Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/devops_center_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb17ba8664a4ecc7a0f9e1d0a861031fba6343df04cec17f159935dd1cdf8706
description: Here are some tips if you encounter issues while using DevOps Center. If needed, get help from your team manager or Salesforce admin to resolve these issues.
products:
  - Salesforce Platform
release: "264"
---
# Troubleshoot Errors

Here are some tips if you encounter issues while using DevOps Center. If needed, get help from your team manager or Salesforce admin to resolve these issues.

## Provide General Feedback

If you want to provide general feedback, use the [DevOps Center Trailblazer group](https://trailhead.salesforce.com/en/trailblazer-community/groups/0F94S000000Guyg). You can also use the group to request product enhancements, start discussions with other DevOps Center users or the product team, and share best practices.

## Issue: User interface doesn’t respond

You notice the DevOps Center user interface doesn’t change after you perform an action. For example, the Create Review button remains disabled after you perform a commit.

**Cause:** If you have Lightning Web Security (LWS) disabled, it can interfere with the user interface’s ability to respond to a user action.

**Action:** Refresh the DevOps Center browser page. Alternately, you can enable LWS to avoid this issue.

## Error: Pushing Failed

When promoting changes, the promotion fails and you see the “Pushing Failed” error.

**Cause:** It’s likely that an access token timed out during the promotion process. In this case, the changes were deployed to the target org but weren’t merged to the pipeline stage’s branch.

**Action:** See if the changes were deployed to the target org. If you see that changes weren’t deployed on the Deployment Status Setup page, the promotion is stalled. See [Stalled Promotions](https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_stalled.htm&release=264.0.0&type=5 "A promotion can stall while Lifecycle Center deploys changes to the target environment or merges changes into the target stage branch. Check the deployment and change request to determine where the promotion stalled, and then follow the appropriate recovery procedure.") to continue.

- Launch the target org. From Setup, find and select **Deployment Status**.
- If the changes were deployed, go to the source control repository and merge the change (pull) request. The changes are now reflected in the pipeline stage’s branch.
- Back in DevOps Center, go to the Pipelines Stages page and complete the promotion. The changes are redeployed to the target org.

## Issue: DevOps Center doesn’t load

When you launch DevOps Center, you see a spinner but the Project page never loads.

**Cause:** If you installed the Salesforce Page Optimizer Chrome extension, it’s not compatible with DevOps Center. We plan to fix this issue in a future release.

**Action:** Remove or disable the extension.

## Error: Promotion Stopped Due to New Events dialog

The promotion was stopped and you see the Promotion Stopped Due to New Events dialog. Sometimes you see this dialog along with the “Too many SOQL queries” red banner.

**Cause:** DevOps Center can’t proceed with the promotion because it’s still processing events from the source control system. These events are required for this promotion to succeed.

**Action:** See [Error: Promotion Stopped Due to New Events Dialog](https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshooting_new_events_detected.htm&release=264.0.0&type=5 "This error can occur if you attempt to promote work items but DevOps Center is processing pending events from the source control system. You sometimes see this dialog in combination with the “Too Many Callouts” error message. To fix this error, you perform a SOQL query to determine if event processing is continuing as expected or has stalled.") for step-by-step instructions.

## Error: sf\_devops:Too many callouts: 101

**Cause:** DevOps Center can’t proceed with the promotion because it’s still processing events from the source control system.

**Action:** See [Error: sf\_devops:Too many callouts: 101](https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshooting_too_many_callouts.htm&release=264.0.0&type=5 "When attempting a promotion, a red banner displays the “too many callouts” error message.") for step-by-step instructions.

## Error: sf\_devops:Too many SOQL queries: 101

You see this error when trying to promote individual work items in a non-bundled stage:

```
sf_devops.AsyncOperationResultCleanup: System.LimitException: sf_devops:Too many SOQL queries: 101
```

**Cause:** You have many work items in a non-bundled stage, or you’re trying to promote more than 30 individual work items in a pipeline stage or 20 work items from the Approved Work Items lists.

**Action:** Promote fewer work items at a time. If you haven’t yet promoted the work items to the first pipeline stage, see [Work Item Management](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_management.htm&release=264.0.0&type=5 "A team uses work items to track the progress of changes created to achieve a specific objective or task. These tasks can include enabling a user story, creating a feature, or addressing a bug. Managing releases through work items makes it easier to track the progress of the overall release and identify areas of concern."). It provides tips on how to reduce the number of work items you’re managing for changes you don’t plan to promote in the near future.

## Error: stalled commit

**Cause:** A stalled commit can occur when updates from external services back to DevOps Center are interrupted during the commit operation.

**Action:** Determine whether the commit succeeded or failed so you know how to fix it. See [Stalled Commits](https://help.salesforce.com/s/articleView?id=platform.devops_center_commit_stalled.htm&release=264.0.0&type=5 "A stalled commit can occur when the updates from the external services back to DevOps Center are interrupted during the commit operation. After you determine when the failure occurred, you can fix it.") for details. Alternatively, change the Status of the work item to Never, and then start again with a new work item.

## Error: Stalled Promotion

**Cause:** A stalled promotion can occur when updates from external services back to DevOps Center are interrupted during deploy or merge operations.

**Action:** Determine where the error occurred so you can fix it. See [Stalled Promotions](https://help.salesforce.com/s/articleView?id=platform.devops_center_promotion_stalled.htm&release=264.0.0&type=5 "A promotion can stall while Lifecycle Center deploys changes to the target environment or merges changes into the target stage branch. Check the deployment and change request to determine where the promotion stalled, and then follow the appropriate recovery procedure.") for details.

## Error: There was an error. Please reload the page...

You see this error when trying to add an environment to the project.

**Cause:** If Session Security “Level Required at Login” is set to `High Assurance`, it prevents the use of asynchronous processing.

**Action:** Ask a Salesforce admin to turn off high assurance for **Manage Auth. Providers**.

- From Setup, enter Identity Verification in the Quick Find box, then select **Identity Verification**.
- Under Session Security Level Policies, for Manage Auth. Providers, select **None**.
- Click **Save**.

## Error: There was an internal data model error. Please reload the page...

You see a work item that indicates that it’s externally merged but you didn’t externally merge it. When you attempt to complete the promotion, you see a red banner with the “internal data model” error message.

**Cause:** Due to event processing delays, a duplicate Work Item Promote (WIP) record was erroneously created.

**Action:** Find and delete the duplicate Work Item Promote record. See [Error: There was an internal data model error. Please reload the page...](https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshooting_reload_page.htm&release=264.0.0&type=5 "A work item indicates that it was externally merged but you didn’t externally merge it. When you attempt to complete the promotion, you see a red banner with the “internal data model” error message.") for step-by-step instructions.

## Error: Ending position out of bounds: -1

You see this error when committing changes or performing some other operation.

**Cause:** If Session Security “Level Required at Login” is set to `High Assurance`, it prevents the use of asynchronous processing.

**Action:** Ask a Salesforce admin to turn off high assurance for **Manage Auth. Providers**.

- From Setup, enter Identity Verification in the Quick Find box, then select **Identity Verification**.
- Under Session Security Level Policies, for Manage Auth. Providers, select **None**.
- Click **Save**.

## Error: Lightning Web Security: Resource loader error loading <...//devopsCenterResources/devopsCenterCSSOverride.css>

**Cause:** You see this error when launching a project or trying to access your work item list. Enabling Test Run for Secure Static Resources for Lightning Components is incompatible with DevOps Center.

**Action:** Disable test run:

- From Setup, enter Release Updates in the Quick Find box, then select **Release Updates**.
- Click **Get Started**.
- Click **Disable Test Run**.

## Error: Bad\_OAuth\_Token

**Cause:** When you try to perform an action from within DevOps Center, such as committing or promoting changes, an error indicates that you have a bad OAuth token. Due to the underlying technologies that support creating sessions that allow DevOps Center to interact with multiple environments in a project’s pipeline, IP addresses aren’t static. Therefore, Lock sessions to the IP address from which they originated must be disabled.

**Action:** Ask a Salesforce admin to disable the setting in the org in which DevOps Center is installed. See Salesforce Help: [Configure Session Settings](https://help.salesforce.com/s/articleView?id=platform.devops_center_configure_session_settings.htm&type=5&language=en_US) for details.

## Error: Did You Log In to the Correct Environment?

**Cause:** DevOps Center acts like you didn’t log into the correct sandbox. In Winter ’23, Salesforce launched Enhanced Domains, which changed sandbox My Domain URL formats to conform to new security standards. When you connect a sandbox in DevOps Center, DevOps Center uses a named credential to facilitate authentication. During the release transition, the named credential will likely require updating after the sandbox is upgraded to the Winter ’23 release.

This issue surfaces when you try to perform an action using the sandbox. Actions include opening a connected sandbox, pulling changes from a connected environment, or promoting changes to the environment.

**Action:** A user with Salesforce admin privileges or the “Customize Application” user permission can update named credentials. After the named credentials are updated, you’re prompted to reauthenticate when you perform an operation against any affected sandbox. See [Troubleshoot DevOps Center Configuration](https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshooting_setup.htm&type=5&language=en_US) for step-by-step instructions.

## Error: Can't pull changes from a Developer or Developer Pro sandbox

**Cause:** Developer sandboxes require that source tracking is enabled.

- In the work item, when you select the non-source-tracked sandbox as your development environment, you see Cannot determine files available to pull - Log in to development environment. Nothing happens if you attempt to log in.
- When you click **Pull Changes**, you see an error message: There was an error. Please reload the page or contact your system administrator if the problem persists.

**Action:** See “If You Connect to a Non-Source-Tracked Sandbox” in [Pull Changes from the Development Environment](https://help.salesforce.com/s/articleView?id=platform.devops_center_work_item_pull_changes.htm&type=5&language=en_US) for options on how to work around this issue.

## Error: Some DevOps Center fields aren’t viewable or editable

**Cause:** Check to see if you turned on encryption for custom fields in managed packages in the org in which DevOps Center is installed.

**Action:** Disable this option before installing the DevOps Center package. See Salesforce Help: [Encrypt Custom Fields in Installed Managed Packages](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_managed_packages.htm&type=5&language=en_US).

## Error: “The request was invalid. Resource protected by organization SAML enforcement.”

**Cause:** GitHub repos owned by an organization aren’t visible in DevOps Center until an organization account owner provides access.

**Action:** See Salesforce Help: [If an Organization Owns the GitHub Repo](https://help.salesforce.com/s/articleView?id=platform.devops_center_org_owns_github_repo.htm&type=5&language=en_US) for instructions on working around this issue.

## Error: “The request was invalid. URL does not reference a valid SFDX project. projectUrl”

**Cause:** A project repository must contain a Salesforce DX project to work with DevOps Center. The easiest way to create a repository is to use a template we provide in GitHub to create your project repository.

**Action:** Log in to GitHub and use the provided repository template at [github.com/forcedotcom/dx-empty](https://github.com/forcedotcom/dx-empty) to create your project repository. See your team manager for assistance.

## Error: no CustomObject named DevopsEnvironment found or no CustomObject named DevopsRequestInfo found

**Cause:** Metadata deployment from a sandbox to a production org fails because the DevopsEnvironment and DevopsRequestInfo objects are available only in your sandbox. These objects are used to manage commit, metadata, and data deployment features. You can only deploy them to a production org with the required permissions.

**Action:** Before you commit or deploy changes, manually remove the DevopsEnvironment and DevopsRequestInfo objects from the metadata XML file.

If you use DX Inspector, you can exclude these objects through the UI. Go to the Change Management page and deselect the DevopsEnvironment and DevopsRequestInfo objects from your change list.

- **[Troubleshoot Common Lifecycle Center Issues](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_troubleshoot_common_issues.htm&release=264.0.0&type=5)**  
    Use this quick reference when a work item, environment sync, or source control connection doesn't work as expected in Lifecycle Center.
- **[Lifecycle Center Error: Repository Rule Violations When You Promote to the Final Stage](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_troubleshoot_branch_protection.htm&release=264.0.0&type=5)**  
    A promotion to the final pipeline stage deploys the changes, but the promotion fails with a repository rule violation. The work items stay in the previous stage, and the promotion change request stays open.
- **[Lifecycle Center Migration Errors](https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshoot_migration.htm&release=264.0.0&type=5)**  
    Here are some tips if you encounter issues while migrating from DevOps Center (Managed Package) to Lifecycle Center.
- **[Troubleshoot Jira Integration Issues](https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshoot_jira_integration.htm&release=264.0.0&type=5)**  
    Resolve common issues with connecting Jira to Lifecycle Center and importing Jira work items.
- **[Lifecycle Center MCP Tools Error: No Project Repository Found](https://help.salesforce.com/s/articleView?id=platform.devops_center_mcp_err_project_repo.htm&release=264.0.0&type=5)**  
    When you try to use the Lifecycle Center MCP tools, you receive an error message that no project repository is connected to your workspace.
- **[Lifecycle Center MCP Tools Error: Incorrect Project or Org Is Active](https://help.salesforce.com/s/articleView?id=platform.devops_center_mcp_err_incorr_proj.htm&release=264.0.0&type=5)**  
    You enter a command for a specific work item, but the tool responds with an error that the item can’t be found.
- **[Lifecycle Center Error: Unresponsive Lightning Page](https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshoot_unresponsive_page.htm&release=264.0.0&type=5)**  
    When you access a Lightning page in Lightning App Builder, you receive a warning message: "You can't add a runtime\_alm\_devops:{component\_name} component there." If you dismiss the warning, the page becomes unresponsive, and you can’t make any further edits.
- **[Error: Unable to Reauthenticate Bitbucket After Credential Changes](https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshoot_bitbucket_reauth.htm&release=264.0.0&type=5)**  
    Your Bitbucket connection with Lifecycle Center works, but when your team revokes tokens or modifies access configurations, the authentication fails. Lifecycle Center prompts you to reauthenticate and the Home page shows that you're logged out.
- **[Error: Deployment of the work items into the next stage failed](https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshooting_special_characters_component_names.htm&release=264.0.0&type=5)**  
    This error occurs when deploying or promoting metadata components with unsupported special characters to a pipeline stage. The error text displays the component name and indicates that it wasn’t able to find the component in the zipped directory. To fix this error, replace the non-supported special characters with their URL-encoded versions.
- **[Error: Promotion Stopped Due to New Events Dialog](https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshooting_new_events_detected.htm&release=264.0.0&type=5)**  
    This error can occur if you attempt to promote work items but DevOps Center is processing pending events from the source control system. You sometimes see this dialog in combination with the “Too Many Callouts” error message. To fix this error, you perform a SOQL query to determine if event processing is continuing as expected or has stalled.
- **[Error: sf\_devops:Too many callouts: 101](https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshooting_too_many_callouts.htm&release=264.0.0&type=5)**  
    When attempting a promotion, a red banner displays the “too many callouts” error message.
- **[Error: There was an internal data model error. Please reload the page...](https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshooting_reload_page.htm&release=264.0.0&type=5)**  
    A work item indicates that it was externally merged but you didn’t externally merge it. When you attempt to complete the promotion, you see a red banner with the “internal data model” error message.
- **[Tests Tab Not Visible in Pipeline](https://help.salesforce.com/s/articleView?id=platform.devops_center_troubleshoot_tests_tab_not_visible.htm&release=264.0.0&type=5)**  
    Troubleshoot issues with the Tests tab not appearing on the pipeline record page in Lifecycle Center.
- **[Include This Information When Contacting Salesforce Support](https://help.salesforce.com/s/articleView?id=platform.next_gen_devops_center_contact_support.htm&release=264.0.0&type=5)**  
    When you contact Salesforce Support about a Lifecycle Center issue, gather these details before opening a case to help support resolve the issue faster.