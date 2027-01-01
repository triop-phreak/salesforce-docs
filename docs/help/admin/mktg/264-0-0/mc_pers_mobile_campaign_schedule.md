---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6754d764f5445e8cfc28f55ef620598c4bb0bb2979c2f90109ccb0a53871e726
title: Schedule a Mobile Campaign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mobile_campaign_schedule.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mobile_campaign_schedule.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 31fc06c8392a9e5b9000823704c39d8a07501f6b9e04dceab00319533a8d65cf
description: You can use the Set Schedule option to define when your Mobile In-App Message or Mobile Data campaign shows to qualified mobile app users. You can configure start and end points. You can also display your campaign only during specific hours for a time period or for all time.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Schedule a Mobile Campaign

You can use the Set Schedule option to define when your Mobile In-App Message or Mobile Data campaign shows to qualified mobile app users. You can configure start and end points. You can also display your campaign only during specific hours for a time period or for all time.

### Required Editions

Create a Mobile In-App Message or Mobile Data campaign and save the campaign. You must be in edit mode to set a campaign schedule.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Premium Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59862e57">Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59862e57 ">To schedule a mobile campaign:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59862e57 ">A role with Campaign Create/Edit permissions</td>

          </tr>
        </tbody>
      </table>

1. Create or edit a Mobile In-App Message or Mobile Data campaign. For more information, see [Create a Mobile In-App Message Campaign](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mobile_campaign_in_app_message.htm&release=264.0.0&type=5 "You can use a Mobile In-App Message campaign to build and deploy messages within mobile apps. Mobile In-App Message campaigns are similar to the infobar messages you can add to your website. You build, manage, and deploy Mobile In-App Message campaigns from within Personalization so you get the same real-time data and personalization you rely on with your other campaigns. You don't need an engineer's help or App Store approval to deploy new or changed messages.") and [Create a Mobile Data Campaign](https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mobile_campaign_data.htm&release=264.0.0&type=5 "Create Mobile Data campaigns so your iOS and Android apps can process Personalization campaign data. Personalization triggers campaigns and delivers the data to your app.").
2. Click **Setup > Campaign Settings**.
3. Click **Set Schedule**.
4. To set a start date and time, select **Start**.
    1. To set the start date, click the calendar icon.
    2. To set the start time, click the clock icon. If you don’t set a specific start time, the campaign starts immediately after you change the campaign state to **Published.**
5. To set an end date and time, select **End**.
    1. To set the end date, click the calendar icon.
    2. To set the end time, click the clock icon. If you don’t set a specific end time, the campaign runs until you change the campaign state to **Testing** or **Disabled.**
6. To display the campaign only during set hours of the day, select **During specific hours**.
    1. To select time blocks, click an individual block or click and drag to select a series of blocks.
    2. Times can be consecutive or random.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_example.png)

Example

The specific times you set are based on your local time zone. If you set a campaign to display from 2PM–6PM and you are in EST, visitors in PST see the campaign from 11AM–3PM PST.