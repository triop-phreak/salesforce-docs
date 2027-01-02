---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 637b716c74f582b0ef03efd46947e29d8083acdc1bcddb6999212ac97faa9d37
title: Review and Resolve Package Install Requests
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/appexchange_install_guide/guides/agentexchange-agentforce-review-install-requests.md
canonical_url: https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/agentexchange-agentforce-review-install-requests.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 93e05a83b361885003df82b02b3054625eb5ec69e7ae5d2d5a54f4592684feb0
products:
  - AppExchange
---

# Review and Resolve Package Install Requests

When a user who can't install apps requests an AgentExchange app, approvers can review the request in Setup, and then install the app or decline the request.

## How Requests Reach You

When a user requests an app, each approver gets an email and an in-app notification. The email shows who requested the app, the app, the org, the source, and why the user is asking. The email links to Package Install Requests in Setup. For details about who is notified and when, see [Notifications for Package Install Requests](https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/agentexchange-agentforce-install-request-notifications.md).

If no one acts on a request in 30 days, it expires and moves to Resolved Requests. In the last 5 days, the list marks the request with an expiration icon that reads **Expires today**, **Expires tomorrow**, or **Expires in N days**. When a request expires, the requester can send a new request.

## Review a Request

1.  From Setup, in the Quick Find box, enter *Package Install Requests*, and then select **Package Install Requests**.

2.  On the **Install Requests** tab, find the request. To narrow the list, search by app, publisher, or requester. From **Filter by status**, select **All Statuses**, **Awaiting Decision**, **Installing**, **Canceling**, or **Install Failed**.

3.  In the request's row, click ⋮, and then select **View Details**.

4.  Read the request details and the requester's message. To open the app's listing, click **View on AgentExchange**.

The list groups requests for the same app and status. If several users requested the same app, the Requested By column shows the first name and "and others," and every requester is notified of your decision.

The list shows each request's app, publisher, source, requester, request date, and status. To sort the list, click **App**, **Requested On**, or **Status**.

## Monitor Installations

The Status column shows where each open request stands. To act on a request, find it on the **Install Requests** tab, click ⋮ in its row, and then select an action. The actions depend on the status.

| Status | What it means | Actions in the row menu |
| :---- | :---- | :---- |
| Awaiting Decision | No one has acted on the request. | View Details |
| Installing | The app is installing. | View Details, Cancel Installation |
| Canceling | The cancellation is in progress. | View Details |
| Install Failed | The installation didn't finish. | View Reason, View Details, Retry, Decline Request |

The list checks for updates every minute. When changes are available, an **Updates available** badge appears. Click **Refresh** to update the list. When an installation finishes or fails, a message appears at the top of the page.

If another approver changes a request before you act on it, you see "Request status has changed." Click **Refresh Table** to see the latest status.

## Install the App

1.  In the request details, select **Install App**.

2.  In **Reason**, enter a message for the requester.

3.  Click **Install for All Users** or **Install for Admins Only**.

The request's status changes to **Installing**. When the installation finishes, the request moves to Resolved Requests as **Installed**. Requesters and approvers are notified.

## Decline a Request

1.  In the request details, select **Decline Request**.

2.  Enter a reason for the requester. The reason is required and can be up to 255 characters.

3.  Click **Decline Request**.

The request moves to Resolved Requests with the status **Declined**. Each requester gets an email that includes your name and your reason, and an in-app notification that the request was declined.

You can also decline a request with the status **Install Failed**. Click ⋮ in the row, select **Decline Request**, enter a reason, and then click **Decline Request**.

## Retry a Failed Installation

1.  For a request with the status **Install Failed**, click ⋮ in its row, and then select **View Reason** to see why it failed.

2.  Click ⋮ again, and then select **Retry**.

3.  Click **Install for All Users** or **Install for Admins Only**. You don't need to enter a reason.

An installation fails if it runs for 24 hours or more. You can retry a failed installation up to 5 times. After the fifth failed retry, the request expires and moves to Resolved Requests, and the requester can send a new request.

## Cancel an Installation

1.  For a request with the status **Installing**, click ⋮ in its row, and then select **Cancel Installation**.

2.  Click **Cancel Installation**. To let the installation continue, click **Keep Installing**.

The status changes to **Canceling** while Salesforce stops the installation. When the cancellation finishes, the request returns to its earlier status. If the request had failed before you retried it, it returns to **Install Failed**. Otherwise, it returns to **Awaiting Decision**. If the cancellation doesn't work, the app keeps installing.

## Review Resolved Requests

1.  On the Install Requests tab, select **Resolved Requests** from the Request view list. To go back, select **Open Requests**.

2.  To filter the list, select a status: **Installed**, **Declined**, or **Expired**. To search, enter text in the search box.

3.  To see more, click ⋮ in the row, and then select an action:

    -   **View Requester's Message** for an installed request. The message shows who installed the app and when.

    -   **View Decline Reason** for a declined request. The message shows who declined it and when.

The list shows who made each decision and when the request last changed. To see an installed app, click **Go to Installed Packages**.

**See Also**

-   [Notifications for Package Install Requests](https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/agentexchange-agentforce-install-request-notifications.md)

-   [Turn Off Package Install Requests](https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/agentexchange-agentforce-turn-off-install-approvers.md)
