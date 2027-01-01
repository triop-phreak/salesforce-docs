---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0042324df0e18f7026557672ef6e78ad36087e7fc190f5cc3f7d309fc73d13b4
title: Create a Channel for a Custom Platform Event
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ev_relay_create_channel_pe.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ev_relay_create_channel_pe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bccba6bb9c5e339cc5d858dc1f517dc4bfa909168e54e5f8975f0a1bdd1a250
description: Create a channel that holds a stream of custom platform events.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create a Channel for a Custom Platform Event

Create a channel that holds a stream of custom platform events.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30155e38">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30155e38 ">To create a PlatformEventChannel:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30155e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. Send a POST request to this URI.
    
    ```
    /services/data/v65.0/tooling/sobjects/PlatformEventChannel
    ```
2. If you’re using Postman, expand **Event Platform** | **Custom Channels** | **Platform Event**, and click **Create channel**.
3. To configure a channel that receives custom platform event messages, set `channelType` to `event`. The channel `label` appears in the event relays UI. Use this example request body. In Postman, click **Body**, and replace the body with this JSON body.
    
    ```
    {
      "FullName": "Carbon_Comparison_Channel__chn",
      "Metadata": {
         "channelType": "event",
         "label": "Carbon Comparison Channel"
      }
    }
    ```
4. Send the request. The response received looks similar to this response.
    
    ```
    {
      "id": "0YLRM00000001es4AA",
      "success": true,
      "errors": [],
      "warnings": [],
      "infos": []
    }
    ```

Now that you created a channel for platform events, add a channel member for one custom platform event. See [Add a Custom Platform Event in a New Channel Member](https://help.salesforce.com/s/articleView?id=platform.ev_relay_create_channel_member_pe.htm&release=264.0.0&type=5 "To add a platform event to the channel that you created, create a channel member.").

#### See Also

- [_Tooling API Developer Guide_: PlatformEventChannel](https://developer.salesforce.com/docs/atlas.en-us.api_tooling.meta/api_tooling/tooling_api_objects_platformeventchannel.htm)
- [_Metadata API Developer Guide_: PlatformEventChannel](https://developer.salesforce.com/docs/atlas.en-us.api_meta.meta/api_meta/meta_platformeventchannel.htm)