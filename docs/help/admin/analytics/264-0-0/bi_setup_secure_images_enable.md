---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bbaea9e713afadb7a74baeee344ec92d65072969d376e17ca89105de2f80e1ee
title: Secure Image Sharing and Downloading
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/analytics/264-0-0/bi_setup_secure_images_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=analytics.bi_setup_secure_images_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 386a9a7b26dfe67abf9205a687e5b2fc622dfa59b74039aafa6ac99818fdb920
description: Control who shares dashboard and lens images to prevent users or profiles from sharing sensitive images. By default, all users can share images of lenses, dashboard widgets, and whole dashboards that contain your org’s data.
products:
  - CRM Analytics
  - Cross Cloud
release: "264"
---
# Secure Image Sharing and Downloading

Control who shares dashboard and lens images to prevent users or profiles from sharing sensitive images. By default, all users can share images of lenses, dashboard widgets, and whole dashboards that contain your org’s data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in Salesforce Classic and Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for an extra cost in <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions. Also available in: <a href="https://help.salesforce.com/articleView?id=bi_tutorials.htm&amp;language=en_US" target="_blank"><strong>Developer</strong> Edition</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d43980e54">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d43980e54 ">To share CRM Analytics images:</td>
              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d43980e54 ">Use CRM Analytics</td>
            </tr>
          </tbody>
        </table>

To block image downloads and shares for everyone in your org, complete the following steps.

1. From Setup, enter Analytics in the Quick Find box, then select **Settings**.
2. Select Secure Image Sharing and Downloading.
3. Click **Save**.
    
    To grant image sharing to select users or profiles, complete the following steps.
    
    1. From Setup, enter Users in the Quick Find box, and then select **Permission Sets**.
    2. Select the CRM Analytics permission set where you want to add the permission, and click **Edit**.
    3. Select **System Permissions**.
    4. Select Share Analytics Images.
    5. Click **Save**.

With the Share Analytics Images user permission enabled, users can do the following actions with images of lenses, dashboard widgets, and whole dashboards.

- Download .png images
- Export images to Quip
- Post images to Chatter
- Include images in annotations
- Share images from conversational explorations and subscription previews
- Use the Analytics Download API

#### See Also

- [Share Dashboards, Widgets, and Lenses](https://help.salesforce.com/s/articleView?id=analytics.bi_incorporate_share_viz.htm&type=5&language=en_US)
- [Converse with Your Data](https://help.salesforce.com/s/articleView?id=analytics.bi_explore_conversations.htm&type=5&language=en_US)
- [Collaborate with Dashboard Annotations](https://help.salesforce.com/s/articleView?id=analytics.bi_dashboard_annotations.htm&release=264.0.0&type=5 "Annotate dashboard widgets with comments posted in the dashboard and in Chatter. With annotations, you can hold conversations about your data and how it’s visualized, with the dashboard right there for reference.")
- [Get Scheduled Updates with Email Subscriptions](https://help.salesforce.com/s/articleView?id=analytics.bi_subscriptions.htm&release=264.0.0&type=5 "Subscribe to lenses and dashboard widgets and receive a daily or weekly email with updates on your most important charts and metrics, and table data in .csv attachments.")