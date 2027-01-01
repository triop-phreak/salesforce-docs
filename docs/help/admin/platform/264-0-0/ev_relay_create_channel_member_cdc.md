---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed084d50ed1d1606ff24607acf528f0dc49123d6ec43c2b4471cf7b2420e2910
title: Add a Change Event in a New Channel Member
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ev_relay_create_channel_member_cdc.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ev_relay_create_channel_member_cdc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 716c61c4acfa58f316fc30cebe837b0c63b1824d7ead8c327cfc8e2502524c43
description: To add a change event to the channel that you created, add a channel member.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Add a Change Event in a New Channel Member

To add a change event to the channel that you created, add a channel member.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d129932e38">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129932e38 ">To create a PlatformEventChannel:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129932e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- [Create a Channel for a Change Event](https://help.salesforce.com/s/articleView?id=platform.ev_relay_create_channel_cdc.htm&release=264.0.0&type=5 "Create a channel that holds a stream of change data capture events.")

Change events are predefined by Salesforce so you don’t define them. To learn about Salesforce objects that support change events, see [Change Event Object Support](https://developer.salesforce.com/docs/atlas.en-us.change_data_capture.meta/change_data_capture/cdc_object_support.htm) in the Change Data Capture Developer Guide.

1. Send a POST request to this URI.
    
    ```
    /services/data/v65.0/tooling/sobjects/PlatformEventChannelMember
    ```
2. If you’re using Postman, expand **Event Platform** | **Custom Channels** | **Platform Event**, and click **Create channel member**.
3. Specify the channel in the `eventChannel` field and the event in the `selectedEntity` field. This example references a change event, `AccountChangeEvent`. Use this example request body. In Postman, click **Body**, and replace the body with this JSON body.
    
    ```
    {
      "FullName": "Account_Channel_chn_AccountChangeEvent",
      "Metadata": {
        "eventChannel": "Account_Channel__chn",
        "selectedEntity": "AccountChangeEvent"
      }
    }
    ```
4. Send the request. The response received looks similar to this response.
    
    ```
    {
      "id": "0v8RM0000000GHCYA2",
      "success": true,
      "errors": [],
      "warnings": [],
      "infos": []
    }
    ```

A channel (PlatformEventChannel) can have multiple channel members (PlatformEventChannelMember), which means that you can add multiple change events to a channel. This example adds only one change event, `AccountChangeEvent`. To add another event to the channel, create another PlatformEventChannelMember.

#### See Also

- [_Tooling API Developer Guide_: PlatformEventChannelMember](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_platformeventchannelmember.htm)
- [_Metadata API Developer Guide_: PlatformEventChannelMember](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformeventchannelmember.htm)