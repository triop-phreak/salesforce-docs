---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e2cfe617360c4091e290b3d9004a71f67962d103af53744632c718ae11a83f8b
title: Troubleshoot Log Center Alerts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_troubleshoot_log_center_alerts.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshoot_log_center_alerts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2358d7b6fed11288b84d196bcb54edaec60cd263308661b3f103b8a3dd17e9e0
description: If you’re missing Log Center notifications in B2C Commerce, check these likely causes and fixes.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Troubleshoot Log Center Alerts

If you’re missing Log Center notifications in B2C Commerce, check these likely causes and fixes.

Troubleshoot Log Center Alerts   
| Problem | Likely Causes | Fix |
| --- | --- | --- |
| Alert notifications are missing. | The alert status is set to Inactive, the threshold is configured too high, or no matching log data exists. | Verify that the alert status badge is Active. To check for data availability over the past 60 minutes, click **Preview**. Lower the threshold or adjust filters if data is missing.![Log Preview](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_log_preview.png) |
| Slack alerts fail to deliver. | The Slack incoming webhook URL is invalid, or the target Slack channel has been archived. | Verify that the target Slack channel exists and is active. Test the webhook configuration URL, and reenter it if necessary. |
| PagerDuty fails to trigger. | The PagerDuty routing key is invalid, or the target service is disabled. | Verify the Events API v2 integration key in your PagerDuty instance. Ensure that the PagerDuty service is active and enabled to receive events. |
| Microsoft Teams alerts fail to deliver. | The notification channel is turned off for the alert’s realm, the alert doesn’t use the Microsoft Teams notification channel, or the URL for the Power Automate workflow is outdated. | See [Troubleshoot Microsoft Teams Notifications](https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshoot_log_center_alerts.htm&release=264.0.0&type=5). |
| A notification channel isn’t visible. | The configured channel realms don’t encompass all of the alert’s selected realms. | In **Notification Channel Configurations**, edit the channel and add the missing realm. A notification channel must be assigned to at least one realm. |

## Troubleshoot Microsoft Teams Notifications

If a Microsoft Teams notification channel doesn’t receive Log Center alerts, then check the following.

1. Confirm that the notification channel is turned on and assigned to the alert’s realm.
2. Confirm that the alert is turned on, that its trigger conditions are met, and that it’s configured to use the Microsoft Teams notification channel.
3. Verify that the Power Automate workflow is turned on and still posts to the intended Microsoft Teams chat or channel.
4. Verify that the workflow URL in Log Center is the current generated URL. Workflow URLs can change when you recreate or replace a workflow.
5. Confirm that the workflow accepts HTTP requests and can process the Adaptive Card request body that Log Center sends.
6. Check the workflow run history in Power Automate for failed or rejected requests.
7. Confirm that the Microsoft Teams account that owns the workflow still has access to the destination chat or channel.
8. If the workflow URL was exposed, then create a new workflow URL and update the Log Center notification channel configuration.

If the issue continues, then provide Salesforce Support with the alert name, affected realm, approximate alert time, notification channel name, and any error from the Power Automate workflow run. Omit the workflow URL from the support request.