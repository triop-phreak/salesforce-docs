---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cd45a965bb3502960eca28b1edabbb85314745ab990782d383ba4ae6dea24a15
title: Send Out-of-Adherence Alerts from Workforce Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/send_out_of_adherence_alerts_from_workforce_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.send_out_of_adherence_alerts_from_workforce_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d202f9c8108f9750ed2cfbf0bc6cba334ae08a055f84a9334c94e42671028402
description: Eliminate the need for supervisors to manually monitor agent availability. Automatically detect when a service representative's actual status doesn't align with their scheduled availability and trigger a notification. Leverage Salesforce Flows to automate real-time alerts through your preferred channel, whether it's Salesforce Lightning Notifications, Slack, or custom integrations with third-party applications. Notify managers, supervisors, and even service reps immediately to enable faster visibility, proactive intervention, and improved workforce adherence.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Send Out-of-Adherence Alerts from Workforce Management

Eliminate the need for supervisors to manually monitor agent availability. Automatically detect when a service representative's actual status doesn't align with their scheduled availability and trigger a notification. Leverage Salesforce Flows to automate real-time alerts through your preferred channel, whether it's Salesforce Lightning Notifications, Slack, or custom integrations with third-party applications. Notify managers, supervisors, and even service reps immediately to enable faster visibility, proactive intervention, and improved workforce adherence.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with Workforce Engagement</td></tr></tbody></table>

## About Out-of-Adherence Alerts

Receive out-of-adherence alerts whenever a service resource's actual presence status differs from their scheduled status. When the actual and scheduled statuses do not match, the flow sends two separate notifications:

- **Salesforce desktop notification:** Generated using a custom notification type.
- **Slack notification:** A formatted message delivered to a private Slack channel through Service Cloud for Slack.

A platform event is triggered each time that a resource's state in Omni doesn't match the planned shift activity. The platform event are:

 
| Attribute | Value |
| --- | --- |
| Platform Event Name | User Service Presence Status Event |
| Platform Event Developer Name | `UsrSvcPresStatusEvent` |

**Event Values**

 
| Field | Description |
| --- | --- |
| `ServiceResourceName` | The name of the rep. |
| Target State | The expected state of the agent, taken from their assigned Shift Activities. |
| Current State | The actual state of the agent, taken from their Omni state. |
| `CreatedDate` | The time the event was triggered. |
| Detect Time | The time that the agent was detected out of adherence. |
| Service Resource ID | Service Resource ID |
| Shift Segment ID | The planned Shift Activity. |

- **[Create the Out-of-Adherence Custom Notification](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_the_out_of_adherence_custom_notification.htm&release=264.0.0&type=5)**  
    Create a custom notification type before building the flow to enable Salesforce desktop alerts.
- **[Create a Platform-Event Triggered Flow](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_a_flow.htm&release=264.0.0&type=5)**  
    Create a platform-event-triggered flow to automate service rep's status changes.
- **[Add Resources to the Flow](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_add_resources_to_the_flow.htm&release=264.0.0&type=5)**  
    Configure resources to store flow variables.
- **[Add a Decision Table](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_add_a_decision_table.htm&release=264.0.0&type=5)**  
    Send a Notification When a Status Mismatches .
- **[Send the Desktop Notification](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_send_the_desktop_notification.htm&release=264.0.0&type=5)**  
    Create desktop notifications using a flow.
- **[Configure Slack Notifications Using a Flow](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_configure_slack_notifications.htm&release=264.0.0&type=5)**  
    Send out-of-adherence notifications to Slack by adding and configuring the Send Slack Message action in your Salesforce flow.
- **[Create a Private Slack Channel for Adherence Alerts](https://help.salesforce.com/s/articleView?id=service.workforce_engagement_create_a_private_slack_channel.htm&release=264.0.0&type=5)**  
    Create a channel in Slack, add resources and post alerts.