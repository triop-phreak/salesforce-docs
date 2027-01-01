---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48e3711817db904a2579fc879c0fc79939653a58d94649637c10543be9c5640c
title: Add the Eventbrite Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_connectors_eventbrite_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_connectors_eventbrite_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fdd9f1450f4b424a187be9be75999841f2c68d8a5290704911ebd0b4ecca5c4
description: To sync event data, add the Eventbrite connector.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add the Eventbrite Connector

To sync event data, add the Eventbrite connector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36226e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36226e38 ">To add a connector:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36226e38 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Connectors page.
    - In Account Engagement, select **Admin** and then select **Connectors**.
    - In the Lightning app, select **Account Engagement Settings** and then **Connectors**.
2. Click **\+ Create New Connector**.
3. In the Event Connectors section, click **Eventbrite**.
4. (Optional) Deselect **Create prospects if they don’t exist**.
    
    To create prospects out of new event participants, keep this setting selected.
5. Choose a campaign.
6. (Optional) Select **Pull historical events**. This setting syncs past events.
    
    When you select **Pull historical events** and **Create prospects if they don’t exist**, prospects are created retroactively for your previous event participants.
7. (Optional) Select **Pull Additional Prospect Fields**.
    
    For more information, see [Eventbrite Field Mappings](https://help.salesforce.com/s/articleView?id=mktg.pardot_connectors_eventbrite_fields.htm&release=264.0.0&type=5 "When you enable the Pull Additional Prospect Fields connector setting, extra fields are mapped and synced. Eventbrite doesn’t overwrite prospect data, but it adds data when the field is empty in Account Engagement.").
8. Click **Create Connector**.
9. In the Status column, click **verify now**.
10. When prompted, log in to Eventbrite and grant access.

Repeat this process for each Eventbrite account that you want to integrate.