---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e265b3185ec61f89ca4d6c33249cb0c36abe6e85b087318605e2e0b1787994e8
title: Manage Slack Apps with Seamless Authentication
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_seamless_auth_apps.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_seamless_auth_apps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 487fc55110fa1f8e748686ed177133ca14ed931a323d794479ccfda2836d27cf
description: Add Salesforce-built Slack apps to your Slack workspace and track them so teams can work in Slack without a custom setup or a separate sign-in.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Manage Slack Apps with Seamless Authentication

Add Salesforce-built Slack apps to your Slack workspace and track them so teams can work in Slack without a custom setup or a separate sign-in.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Some Salesforce features include their own built-in Slack app. These apps ship inside Salesforce and rely on your org's existing connection to Slack. Manage them all from the Slack Apps with Seamless Authentication page in Setup. The apps that you see on the page depend on your org's entitlements.

## Check Your Prerequisites

Before you request an app install, verify these setup requirements in your org.

- Connect your Salesforce org to Slack. If you don't connect them first, the Setup page shows Connection Required for each app. See [Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack) in Slack Help.
- Turn on the Salesforce feature that owns the app. If the feature is off, the app doesn't appear or shows Feature Disabled.
- Confirm that you have the Customize Application and Modify All Data permissions.
- Check the license requirements for the app. For example, to use the Frontline Slack app, you need a Frontline Workforce Management add-on license, which includes the Shift Management app. You also need at least one Slack Enterprise+ license, unless your org already has Slack with Field Service, and a Slack Frontline seat for each worker.

## Install an App in Your Slack Workspace

Request an install for a Salesforce-built Slack app from Setup. You can change the names that people see in Slack before you send the request.

1. From Setup, in the Quick Find box, enter Slack, and then select **Slack Apps with Seamless Authentication**.
2. Find the app that you want, open its row menu, and select **Request Install**.
3. Optionally, change the app's display name and the bot's display name.
    
    These are the names that people see in Slack.
4. Click **Send Request**.

What happens next depends on your Slack workspace rules.

- If your workspace requires app approval, the status changes to Pending Approval. A Slack admin approves the request in Slack, and Slack installs the app. Enterprise Grid orgs always require approval.
- If your workspace doesn't require app approval, the status changes to Ready to Install. To finish the install, select the **Install** link in Setup, and complete the setup in Slack.

After the app is installed, its status changes to Active in Slack.

## Cancel or Re-Request an Install

Withdraw a pending install request, or send a new request after an install is denied, canceled, or removed.

- To withdraw a pending request, open the app's row menu and select **Cancel Request**.
- To send a new request, open the app's row menu and select **Re-request Install**.
    
    Re-request an install if a Slack admin denies your request, you cancel it, or someone removes the app from Slack. If you disabled the app earlier, this action creates a new app in Slack.

## Rename an App

Customize an app's display name and bot name for each Slack workspace. If your Slack workspace connects to multiple Salesforce orgs, use a unique name for each org-to-app connection so that users can tell the installs apart in Slack.

1. On the Slack Apps with Seamless Authentication page in Setup, find the app and workspace that you want to update.
2. Open the app's row menu and select **Rename**.
3. Enter a new display name for the app and its bot.
4. Click **Send Request**.

## Disable an App

Disable an app to uninstall it from Slack and stop it from working.

1. Open the app's row menu and select **Disable App**.
2. Confirm your choice.

Slack uninstalls the app and revokes its tokens, so the app stops working. To use the app again later, request a new install.

## Troubleshoot App Statuses

Check the Status column on the Slack Apps with Seamless Authentication page in Setup to see what's happening with your app and what to do next.

  
| Status | What It Means | What to Do |
| --- | --- | --- |
| Not Published | You haven't sent the app to Slack yet. | Request an install. |
| Pending Approval | Your request needs Slack admin approval. | Wait for approval, or cancel the request. |
| Ready to Install | Your workspace doesn't require approval, and the app is ready for setup. | Select the **Install** link in Setup, and complete the setup in Slack. |
| Active in Slack | The app is live and ready for use. | No action is needed. |
| Denied | A Slack admin denied the request. | Talk to your Slack admin, and then re-request the install. |
| Canceled | You canceled the request. | Re-request the install. |
| Revoked | You disabled the app, or someone removed it from Slack. | Re-request the install. |
| Out of Sync | An app update is waiting to sync after a Salesforce upgrade or a Slack admin denial. The app still works with its current permissions. | Request an install to send the update. |
| Pending Reapproval | An app update needs a Slack admin's approval for new permissions. | Wait for your Slack admin. |
| Ready to Reinstall | An app update was pushed to Slack, and the app needs to be reinstalled. The app keeps working with its current permissions in the meantime. | Select the **Install** link in Setup, and complete the setup in Slack. |
| Restricted | A Slack admin restricted the app. The app works for now, but you can't install it anywhere new. | Talk to your Slack admin. |
| Error | Salesforce couldn't send the app to Slack. | Select **View Details** to check the error, and then request the install again. |
| Feature Disabled | You turned off the Salesforce feature that owns the app. An installed app stays in Slack. | Turn the feature back on, or disable the app. |
| Connection Required | Your Salesforce org isn't connected to Slack. | Connect your org to Slack first. |
| Status Unavailable | Salesforce couldn't read the app's status. | Refresh the page. |

## Keep These Details in Mind

- You control the app's settings from Salesforce. Slack admins and developers can't edit them in Slack's app settings pages.
- These built-in apps don't count toward your Slack workspace's app limit.
- If a Slack admin uninstalls the app directly in Slack, the status in Salesforce Setup changes to Revoked.

#### See Also

- [Get Started with Slack in Salesforce](https://help.salesforce.com/s/articleView?id=slack.slack_salesforce_setup.htm&release=264.0.0&type=5 "Use Slack in your Salesforce org to collaborate in real-time, automate key processes, and more. If you don’t use Slack yet, you can use the Slack guided setup to create a workspace, configure Salesforce channels, and invite users to Slack.")
- [Connect an Existing Slack Workspace to Salesforce](https://help.salesforce.com/s/articleView?id=slack.slack_connections.htm&release=264.0.0&type=5 "To easily manage access to Salesforce tools such as Salesforce channels and Sales Cloud in Slack, set up a connection with Salesforce. Create and manage configurations to automatically or manually map member accounts.")
- [Slack Help: Connect Salesforce and Slack](https://slack.com/help/articles/30754346665747-Connect-Salesforce-and-Slack)