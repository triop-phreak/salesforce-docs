---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 368d64676a4eca8ae8a463f80ea996921025d29227a5bcc23322238beef7d660
title: Set Up App Alerts for Web
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_app_alerts_setup_web.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_app_alerts_setup_web.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec0998577c26989a113970b95295ea5390f5557b47cdc31bb3aba863eb5e2f65
description: Configure the web experience so users can view alerts directly within the Life Sciences Commercial app. Add the built-in Notifications List Lightning component to a record page or home page to ensure that users can access and interact with alerts within the standard web workflow. The details on the component appear based on the context and visibility rules that you configure.
products:
  - Life Sciences
release: "264"
---
# Set Up App Alerts for Web

Configure the web experience so users can view alerts directly within the Life Sciences Commercial app. Add the built-in Notifications List Lightning component to a record page or home page to ensure that users can access and interact with alerts within the standard web workflow. The details on the component appear based on the context and visibility rules that you configure.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d256250e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d256250e68 ">To configure App Alerts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d256250e68 ">
              <p>Life Sciences Commercial Admin</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Notifications List component is available only on the web and not on the mobile app. To access alerts on mobile, use the bell icon in the top-right corner to open the message pane.

1. From the App Launcher, find and select **Life Sciences Commercial**.
2. Click the ![Life Sciences Commercial app settings icon.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_settings_icon_width_20px.png) icon on the home page or a record page, and then click **Edit Page**.
3. In the Components section, find and select **Notifications List**.
4. Drag the component to the canvas.
5. Enter the number of records that you want to show on the component.
6. Set the component visibility, if necessary.
7. Save your changes.
8. Activate the page and assign it as the org default or app default, or to a specific app and profile combination.