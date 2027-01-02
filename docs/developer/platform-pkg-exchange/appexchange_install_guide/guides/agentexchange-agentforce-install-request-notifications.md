---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d9ce941964841518dddc216b1082bbc54f82ac38244ee674008b7a36b872530e
title: Notifications for Package Install Requests
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-pkg-exchange/appexchange_install_guide/guides/agentexchange-agentforce-install-request-notifications.md
canonical_url: https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/agentexchange-agentforce-install-request-notifications.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: fd99e9b33ffd384828d7a8bbeba3f82c700e78573b22e1dea4d906e9f55e119d
products:
  - AppExchange
---

# Notifications for Package Install Requests

Approvers and requesters get email and in-app notifications as an install request moves from request to decision. Use this topic to see who is notified, and when.

Approvers who are active and have permission to install apps get new-request and expiry notifications. Removed approvers don't receive notifications.

## Who Is Notified

| Event | Approvers | Requester |
| :---- | :---- | :---- |
| A user sends a request | Email and in-app notification: "Install request from {user}." Each approver is notified. | Email ("Your Salesforce install request was received") and in-app notification ("Request sent to your admin"). |
| An approver installs the app, and the installation succeeds | In-app notification: "App installed." Sent to the approver who started the installation, unless that approver is also the requester. | Email ("Your Salesforce app is installed") and in-app notification ("App installed"). |
| An installation fails | In-app notification only: "Install Failed." Sent to the approver who started the installation. The message says you can retry. | No notification. |
| An installation runs for 24 hours or more | In-app notification only: "Install Failed." The message says the installation ran for more than 24 hours and that you can retry. | No notification. |
| An approver declines the request | No notification. | Email ("Your Salesforce install request was declined") that includes the approver's name and reason, and in-app notification ("Install request declined"). |
| No one acts on a request for 30 days | Email and in-app notification: "Install request expired." | Email and in-app notification. The message says you can send a new request. |
| A request fails 5 retries | Email and in-app notification: "Install request expired." Sent to the approver who retried the installation. | Email and in-app notification. The message says you can send a new request. |
| An approver turns off Package Install Requests | Email and in-app notification: "Install requests expired." Sent to all approvers. | Email and in-app notification. The message says the request expired and that the user can send a new request after the feature is turned back on. |
| An approver cancels an installation | No notification. A message at the top of the page confirms the result. | No notification. |

## Where to Find Notifications

-   **In-app:** In Salesforce, click the bell icon.

-   **Email:** Emails come from Salesforce AgentExchange. In approver emails, the **Package Install Requests** link goes to the page in Setup.

**See Also**

-   [Review and Resolve Package Install Requests](https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/agentexchange-agentforce-review-install-requests.md)

-   [Add and View Approvers](https://developer.salesforce.com/docs/platform/appexchange-install-guide/guide/agentexchange-agentforce-add-install-approvers.md)
