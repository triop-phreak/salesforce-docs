---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 88df786af5cb2a635a8f3ababe10134a74488161dcc6ca9d2c5202bd949bb6a8
title: Set Up Shift Management for Slack
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/slack/264-0-0/slack_shift_mgmt_set_up.md
canonical_url: https://help.salesforce.com/s/articleView?id=slack.slack_shift_mgmt_set_up.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4c563a9edb8dc3f73bc5ef7f2cc507652e92905771d598e97c722a222a31fd14
description: To give frontline workers access to Shift Management in Slack, a Salesforce admin and a Slack admin complete the setup steps in order.
products:
  - Slack
  - Cross Cloud
release: "264"
---
# Set Up Shift Management for Slack

To give frontline workers access to Shift Management in Slack, a Salesforce admin and a Slack admin complete the setup steps in order.

## Requirements

- Your org needs a Frontline Workforce Management add-on license, at least one Slack Enterprise+ license, unless your org already has Slack with Field Service, and a Slack Frontline seat for each worker.
- Each worker must have an account in both Slack and Salesforce. Accounts are mapped by email or SAML NameID, and automatic user account mapping is on when the org is connected.
- Frontline worker accounts must exist in the right Slack workspaces.
- Each worker needs the Workforce Management Worker permission set and an active service resource that's linked to their user.

The Salesforce admin turns on Frontline Workforce Management, connects the org to Slack, and requests the app install. The Slack admin approves the org connection and the install. Then the Salesforce admin gives workers access.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-slack-slack_apps-264-0-0-production-enus/1e1ed09c-1496-477f-8815-24f1d5eb1aa8/images/icon_note.png)

Note The setup steps alternate between the Salesforce admin and the Slack admin. Complete the steps in order.

1. **[Turn On Frontline Workforce Management](https://help.salesforce.com/s/articleView?id=slack.slack_shift_mgmt_turn_on_fwm.htm&release=264.0.0&type=5)**  
    Salesforce admin task: Turn on Frontline Workforce Management and set up your workforce.
2. **[Connect the Salesforce Org in Slack](https://help.salesforce.com/s/articleView?id=slack.slack_shift_mgmt_connect_org.htm&release=264.0.0&type=5)**  
    Slack admin task: Request a connection between your Slack organization and the Salesforce org.
3. **[Approve the Slack Connection in Salesforce](https://help.salesforce.com/s/articleView?id=slack.slack_shift_mgmt_approve_connection.htm&release=264.0.0&type=5)**  
    Salesforce admin task: Approve the pending connection request from Slack.
4. **[Activate the Connection in Slack](https://help.salesforce.com/s/articleView?id=slack.slack_shift_mgmt_activate_connection.htm&release=264.0.0&type=5)**  
    Slack admin task: Activate the approved connection.
5. **[Request the Shift Management Install](https://help.salesforce.com/s/articleView?id=slack.slack_shift_mgmt_request_install.htm&release=264.0.0&type=5)**  
    Salesforce admin task: Send a request to install the Shift Management app in Slack.
6. **[Approve the Shift Management Install in Slack](https://help.salesforce.com/s/articleView?id=slack.slack_shift_mgmt_approve_install.htm&release=264.0.0&type=5)**  
    Slack admin task: Review and approve the install request.
7. **[Give Workers Access](https://help.salesforce.com/s/articleView?id=slack.slack_shift_mgmt_worker_access.htm&release=264.0.0&type=5)**  
    Salesforce admin task: Give each worker the permission set and service resource that Shift Management needs.

#### See Also

- [Use the Shift Management App](https://help.salesforce.com/s/articleView?id=slack.slack_shift_mgmt_use.htm&release=264.0.0&type=5 "Frontline workers can see their schedules, clock in and out, swap shifts, review time sheets, and request time off from the Shift Management app in Slack.")