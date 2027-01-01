---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d11a8d33ff40fded6c1e81177392c77c03aeb114f774f9cb6b7174f77739721
title: Prepare Your Service Reps for Unified WhatsApp Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_prepare_users_service_uwa.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_prepare_users_service_uwa.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4282ae7289bef01e2f0fcbd78444564ced28e80b3c485e3b1392de2556d4fa42
description: Before you launch Unified WhatsApp in your org, give marketing and service reps the right permissions to assist customers.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Prepare Your Service Reps for Unified WhatsApp Messaging

Before you launch Unified WhatsApp in your org, give marketing and service reps the right permissions to assist customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: </p>
              <ul>
                <li><strong>Enterprise</strong> and <strong>Unlimited</strong> Editions for Service Cloud</li>

                <li><strong>Growth</strong> or <strong>Advanced</strong> Editions Marketing Cloud Next</li>

                <li><strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions for Marketing
                  Cloud Engagement</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d22832e92">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22832e92 ">To assign permission set licenses</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22832e92 ">Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22832e92 ">To create permission sets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22832e92 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22832e92 ">To edit users</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22832e92 ">Manage Internal Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d22832e92 ">To assign permission sets</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d22832e92 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

## Assign the Messaging User Permission Set License to Reps

Give reps access to the App Permissions that they'll need to message in Unified WhatsApp.

1. From Setup, in the Quick Find box, enter Users, and select **Users**.
2. Select a user from the Full Name column.
3. Hover over **Permission Set License Assignments**, and click **Edit Assignments**.
4. Select the **Messaging User** permission set license with the description "Gives Service Cloud users access to Messaging Setup and to Messaging chat functionality and message session records."
5. Save your changes.

## Create a Unified WhatsApp User Permission Set

Establish the user permission set that lets reps message with Unified WhatsApp.

1. From Setup, in the Quick Find box, enter Permission Sets, and select **Permission Sets**.
2. Click **New**.
3. Name the permission set, and save it.
4. Select **App Permissions**.
5. Click **Edit**.
6. Select **Agent Initiated Outbound Messaging**, **Configure Messaging**, and **Messaging Agent**.
7. Save your changes.

## Create a Presence Status for Unified WhatsApp

Create an Omni-Widget menu option that users can select to make themselves available to accept and send Unified WhatsApp messages. Assign that presence status to your custom user permission set.

1. [Enable Omni-Channel](https://help.salesforce.com/s/articleView?id=service.omnichannel_enable.htm&language=en_US).
2. [Create a presence status for Unified WhatsApp](https://help.salesforce.com/s/articleView?id=service.service_presence_create_presence_status.htm&language=en_US).
3. From Setup, in the Quick Find box, enter Permission Sets, and select **Permission Sets**.
4. Click the name of your custom permission set for Unified WhatsApp.

## Assign Licenses and Permissions to Your Reps

Assign the Service Cloud User license, the user permission set that you just created, and the Marketing Cloud Manager permission set to your reps.

1. From Setup, in the Quick Find box, enter Users, and select **Users**.
2. Select a user from the Full Name column.
3. Click **Edit**.
4. Select **Service Cloud User**.
5. Save your changes.
6. Hover over **Permission Set Assignments**, and click **Edit Assignments**.
7. Under Available Permission Sets, select the permission set that you created in the previous section.
8. Click the arrow pointing towards the Enabled Permission Sets box.
9. Save your changes.