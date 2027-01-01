---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9474d2bad3c480a1b4fc046c1a9887442672c401b0d4684dc736ff3e18d75415
title: Add the GoToWebinar Connector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_connectors_gotowebinar_add.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_connectors_gotowebinar_add.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b4a69a48db53e208d5728e4c923e9b181ae755747df9f106eb7bff715e5082ac
description: To sync webinar data, add the GoToWebinar connector.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Add the GoToWebinar Connector

To sync webinar data, add the GoToWebinar connector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d102749e38">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e38 ">To add a connector:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d102749e38 ">
              <span>Account Engagement Administrator role</span>
            </td>

          </tr>
        </tbody>
      </table>

1. Open the Connectors page.
    - In Account Engagement, select **Admin** and then select **Connectors**.
    - In the Lightning app, select **Account Engagement Settings** and then **Connectors**.
2. Click **\+ Create New Connector**.
3. In the Webinars section, click **GoToWebinar**.
4. Enter your GoToWebinar username. This user must be a GoToWebinar organizer.
5. (Optional) Deselect **Create prospects if they don’t exist**.
    
    If you use Account Engagement forms and completion actions for registration, deselect this setting. To create prospects out of new participants, keep this setting selected.
6. To backfill webinar data the first time you set up your connector, select **Pull historical webinars**.
    
    For better performance, we recommend that you deselect this setting after your first sync.
7. Select a campaign.
8. Click **Create Connector**.
9. In the Status column, click **verify now**.

Repeat this process for each GoToWebinar account you want to integrate.