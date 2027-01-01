---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b73456d31f013e5aae9bd696b2c4700b4d760c07c1de1a2bf2fe8c7f794f5b2
title: MobilePush and Journey Builder
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_mp_configuring_mobilepush_for_use_with_journey_builder.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_mp_configuring_mobilepush_for_use_with_journey_builder.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 384858e290411c139e4071aab04931cc60f9678fc2ce63d6fd221199b2d4d57b
description: To use MobilePush with Journey Builder, complete these prerequisites and review the personalization considerations.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# MobilePush and Journey Builder

To use MobilePush with Journey Builder, complete these prerequisites and review the personalization considerations.

- Confirm that MobilePush, Content Builder, and Journey Builder are enabled for your Marketing Cloud Engagement account. If they aren’t, contact your account executive.
- If you don’t see the push notification canvas activity in Journey Builder, your Salesforce admin must give you permission. Enable the permission in the Installed Packages section under Administration and Account in Marketing Cloud Engagement.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note For messages created after the March 2020 release, the Activity Name replaces the Reporting ID in Journey Builder Push and In-App activities. This update allows for easier identification of your message in reports and data extracts.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="What to Expect with Older Push and In-App Activities">
      <caption>What to Expect with Older Push and In-App Activities</caption>
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8442e51">Use Case</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8442e54">Post-Release Behavior</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d8442e51 ">
            <strong>Journey Activated Prior to Release</strong>
          </td>

          <td data-label="Post-Release Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d8442e54 ">
            <ul>
              <li>Running journey activities continue to use Reporting ID.</li>

              <li>Reporting ID is present only on the read-only summary view of
                the Activity.</li>

              <li>When the Activity is copied or versioned, the Reporting ID is
                not present.</li>

              <li>Reselect the new version or copy, and the new version shows the
                new naming format. <strong>Reporting ID isn’t present.</strong></li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d8442e51 ">
            <strong>Draft Journey Created Before the Release and Activated After the
              Release</strong>
          </td>

          <td data-label="Post-Release Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d8442e54 ">
            <ul>
              <li>Reselect the content, and a new naming format is used.</li>

              <li>
                <strong>Reporting ID isn’t present.</strong>
              </li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Use Case" class="slds-cell-wrap" style="vertical-align:top;" headers="d8442e51 ">
            <strong>New Journeys Created After Release</strong>
          </td>

          <td data-label="Post-Release Behavior" class="slds-cell-wrap" style="vertical-align:top;" headers="d8442e54 ">
            <ul>
              <li>
                <strong>Reporting ID isn’t present.</strong>
              </li>

              <li>New activities use the new naming format.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note When contacts delete your app or disable push notifications in their mobile device’s settings, they don’t receive Journey Builder push notifications.

## Personalization Considerations

In Journey Builder, you can use Journey Builder entry source attributes to personalize your push messages. Journey Builder first attempts to pull the attribute value from the Journey Builder entry source. If no value is found, Journey Builder attempts to pull the attribute value from the contact record in the MobilePush demographics table.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_mobile_studio-264-0-0-production-enus/4334593b-f5a9-4d21-9316-6143930962cc/images/icon_note.png)

Note When you use a data extension as an entry source in Journey Builder, you can add personalization strings in the subject line or CloudPage.

- **[Send Push Notifications with Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_use_mobilepush_with_journey_builder.htm&release=264.0.0&type=5)**  
    You can send push notifications and inbox messages in Journey Builder to create a sequence of messages, such as a welcome experience or an abandoned cart reminder.

#### See Also

- [Create the Push Notification Activity in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_configure_push_in_journey_builder.htm&language=en_US)
- [Configure an Existing Content Builder Push Notification in Journey Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_jb_configure_cb_push_in_jb.htm&language=en_US)
- [Create a Push Notification in Content Builder](https://help.salesforce.com/s/articleView?id=mktg.mc_ceb_create_mobile_push.htm&language=en_US)
- [Create and Send a Push Notification](https://help.salesforce.com/s/articleView?id=mktg.mc_mp_outbound_message.htm&release=264.0.0&type=5 "Use the Outbound Message template in MobilePush to send a push message to mobile devices based on demographic attributes.")