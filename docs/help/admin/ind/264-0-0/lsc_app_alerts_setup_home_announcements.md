---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 619b72bdf1a2db01bb97e06bfa24738188a16a7b53e56d608a45675689d80216
title: Set Up Home Office Announcements for Web and Mobile
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_app_alerts_setup_home_announcements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_setup_home_announcements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8f8955697cd6d67d4b8b85411d7815b1b4d2ffd16ac4a6f4eb3da9c8dba1283a
description: Configure the web and mobile experience so that announcements and messages from the home office are visible to users. Add the Announcements Lightning component to a record page or home page of the Life Sciences Commercial app and Life Sciences Cloud Mobile app.
products:
  - Life Sciences
release: "264"
---
# Set Up Home Office Announcements for Web and Mobile

Configure the web and mobile experience so that announcements and messages from the home office are visible to users. Add the Announcements Lightning component to a record page or home page of the Life Sciences Commercial app and Life Sciences Cloud Mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d53871e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d53871e66 ">To configure App Alerts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d53871e66 ">
              <p>Life Sciences Commercial Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

Prerequisite: Make sure that you have these [object and field permissions](https://help.salesforce.com/s/articleView?id=platform.security_data_access_mgmt.htm&type=5&language=en_US):

- Read access on the App Alert object
- Read access on the Type, Message, Additional Message, Image URL, and Valid Until Date fields

1. From the App Launcher, find and select **Life Sciences Commercial**.
2. Click the ![Life Sciences Commercial app settings icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_settings_icon_width_20px.png) icon, and then click **Edit Page**.
3. In the Components section, find and select **LSC Home Announcements**.
4. Drag the component to the canvas.
5. Set the component visibility, if necessary.
6. Save your changes.
7. Activate the page and assign it as the org default or app default, or to a specific app and profile combination.