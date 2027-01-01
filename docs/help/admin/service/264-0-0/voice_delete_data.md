---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89aa74a8287f30c1db39a7516dafa1f0a640a44ee62e3e390e3e3fec3fa9af96
title: Delete Voice Call Customer Data
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_delete_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_delete_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d1ef9955960bcd2f0d7cf4c306bb208a67f59c788eca31e15268291e31769ff3
description: Delete customers’ personal identifiable information (PII) from your Salesforce Voice (formerly Service Cloud Voice) contact center.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Delete Voice Call Customer Data

Delete customers’ personal identifiable information (PII) from your Salesforce Voice (formerly Service Cloud Voice) contact center.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d113766e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d113766e75 ">To delete voice call data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d113766e75 "><samp class="parmname">Allow Users with Modify All Data to delete voice
                calls</samp></td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)

Note To maintain security and compliance, follow the data management instructions in this article to delete voice conversation data. Salesforce doesn’t proactively delete data on your behalf, and Salesforce Support can’t update or delete voice conversation data. As a Salesforce customer, managing and deleting customer data is your responsibility.

1. Open the customer’s Voice Call record page.
2. Find the Voice Call record ID. The record ID is the Voice Call record URL’s alphanumeric series between VoiceCall/ and /view.
3. Run a SOQL query to get the target Voice Call record's VoiceCallRecording record ID. Enter `SELECT CallRecordingId FROM VoiceCall WHERE Id='<TARGET_VOICE_CALL_RECORD_ID>'`
4. From the Voice Call record, open the dropdown, and click **Delete**.
5. Use your preferred method, such as the Developer Console, to delete the VoiceCallRecording record with the CallRecording ID identified by the SOQL query.
6. To delete customer metadata and call recordings from the partner telephony vendor's system, contact Amazon Connect or your partner telephony provider. Your telephony provider uses the VendorCallKey to identify the customer’s unique calls and metadata.
7. To make sure that all data associated with a Voice Call is deleted, including transcripts stored by Salesforce, use the [Delete Conversation Participant Data API](https://developer.salesforce.com/docs/service/conversation-data-api/references/conversation-data-api-reference?meta=deleteConversationParticipantData) from Conversation Data API. This API deletes all Voice Calls associated with a participant. For participantEntityId, use the value of the EndUserId field on the VoiceCall object, which links to the Messaging End User.

You can also delete conversation data by using these methods:

- Use the [Delete Conversations by ID API](https://developer.salesforce.com/docs/service/conversation-data-api/references/conversation-data-api-reference?meta=deleteConversationsById) from the Conversation Data API to delete specific conversations by their IDs.
- Use Flow or Apex to delete conversation data. See [Delete with Flow and Apex](https://developer.salesforce.com/docs/service/conversation-data-api/guide/delete-with-flow-and-apex.html).