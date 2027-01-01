---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7fc755f20a40b0bc0d1b41700e92bbafb44b0a38fd87c7735295f272ee64e470
title: Create a Channel for a Change Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ev_relay_create_channel_cdc.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ev_relay_create_channel_cdc.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6f0b758fff05ebc82e43caa83692a8cd223210666e9e1b79fdf49b7f624bca3
description: Create a channel that holds a stream of change data capture events.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create a Channel for a Change Event

Create a channel that holds a stream of change data capture events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d200538e38">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d200538e38 ">To create a PlatformEventChannel:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d200538e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Send a POST request to this URI.
    
    ```
    /services/data/v65.0/tooling/sobjects/PlatformEventChannel
    ```
2. If you’re using Postman, expand **Event Platform** | **Custom Channels** | **Platform Event**, and click **Create channel**.
3. To configure a channel that receives change event messages, set `channelType` to `data`. The channel `label` appears in the event relays UI. Use this example request body. In Postman, click **Body**, and replace the body with this JSON body.
    
    ```
    {
      "FullName": "Account_Channel__chn",
      "Metadata": {
         "channelType": "data",
         "label": "Account Channel"
     }
    }
    ```
4. Send the request. The response received looks similar to this response.
    
    ```
    {
      "id": "0YLRM00000001fR4AQ",
      "success": true,
      "errors": [],
      "warnings": [],
      "infos": []
    }
    ```

Now that you created a channel for change events, add a channel member for one change event. See [Add a Change Event in a New Channel Member](https://help.salesforce.com/s/articleView?id=platform.ev_relay_create_channel_member_cdc.htm&release=264.0.0&type=5 "To add a change event to the channel that you created, add a channel member.").

#### See Also

- [_Tooling API Developer Guide_: PlatformEventChannel](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_platformeventchannel.htm)
- [_Metadata API Developer Guide_: PlatformEventChannel](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformeventchannel.htm)