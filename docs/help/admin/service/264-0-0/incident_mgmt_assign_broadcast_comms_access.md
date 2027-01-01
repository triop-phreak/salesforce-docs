---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 40a396cf42910505b7a0eb0365ac6e4aebf3cc0102d8ccbcc3bf61cfb9b8209e
title: Give Users Access to Broadcast Communications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/incident_mgmt_assign_broadcast_comms_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.incident_mgmt_assign_broadcast_comms_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c16870902e28c4a3b0a6f91c37de74a3f0d345e9c3c35d83da810ea077f4cde1
description: To let users create different broadcast types, give them access to Broadcast Communications object permissions.
products:
  - Service Cloud
release: "264"
---
# Give Users Access to Broadcast Communications

To let users create different broadcast types, give them access to Broadcast Communications object permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

Before you grant users access to Broadcast Communications objects, enable broadcast types.

1. From Setup, in the Quick Find box, enter Customer Service Incident Management, and then click **Customer Service Incident Management**.
2. From the Broadcast Settings tab, find Give Users Access to Broadcast Communications, and click **Go to Permission Sets**.
3. Select an existing incident team permission set or create one.
4. Select **Object Settings** and grant access to the following:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:30.303030303030305%">
              <col style="width:69.69696969696969%">
            </colgroup>
            <tbody>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Broadcast Communications</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">To let users create broadcast communications like broadcast email and broadcast site
                  banners, give users Create access to Broadcast Communications.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Broadcast Communication Audience</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">To let users see the broadcast communication record and the message that was sent,
                  give users Create access to Broadcast Communication Audiences and Edit access to the
                  broadcast communication’s Subject field.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Broadcast Topics</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">To let users set up broadcast types like broadcast site banners, give users Create
                  access to Broadcast Topics. The user can then create a broadcast topic and assign it to
                  networks.</td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Broadcast Topic Collaboration Rooms</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>To let users set up broadcast Slack messages, give users Create access to
                    Broadcast Topic Collaboration Rooms.</p>
                  <p style="margin-bottom:0;">To let users send broadcast Slack messages,
                    give users Read access to Broadcast Topic Collaboration Rooms.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Broadcast Topic Groups</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>To let users set up broadcast alerts, give users Create access to Broadcast Topic
                    Groups.</p>
                  <p style="margin-bottom:0;">To let users create broadcast alerts, give users Read access to Broadcast
                    Topic Groups.</p>
                </td>

              </tr>
              <tr class="">
                <td class="slds-cell-wrap" style="vertical-align:top;">Broadcast Topic Networks</td>

                <td class="slds-cell-wrap" style="vertical-align:top;">
                  <p>To let users set up broadcast site banners, give users Create access to Broadcast
                    Topic Networks.</p>
                  <p style="margin-bottom:0;">To let users create broadcast site banners, give users Read access
                    to Broadcast Topic Networks.</p>
                </td>

              </tr>
            </tbody>
          </table>
5. To let users create a broadcast site banner, alert, or Slack message, ensure that the Run Flows system permission is enabled for the permission set.
6. To let users send a broadcast Slack message, ensure that the Send Custom Notifications system permission is enabled for the permission set.
7. To let users with a supported Experience Cloud license see a broadcast site banner, [set the Broadcast Communication Audience sharing default to Public Read Only](https://help.salesforce.com/s/articleView?id=platform.admin_sharing.htm&type=5&language=en_US).
8. Assign the permission set to users.