---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f805032c24f2ef1b2077de58a9e8d9d063a9812bbda440b173644e5eff46bc52
title: Import Messaging and Mixed Queues from Amazon Connect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/voice_import_mes_mix_queue.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.voice_import_mes_mix_queue.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 42a7a2bfde8e797d33ad6a7e944744427721acafae446c1311206c66e58c58b4
description: Import Amazon Connect queues that handle messaging, voice, or both into your Salesforce contact center. The import creates contact center queues with the correct supported objects based on each routing profile’s channel configuration.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Import Messaging and Mixed Queues from Amazon Connect

Import Amazon Connect queues that handle messaging, voice, or both into your Salesforce contact center. The import creates contact center queues with the correct supported objects based on each routing profile’s channel configuration.

### Required Editions

This article applies to:

- Salesforce Voice with Amazon Connect
- Salesforce Voice with Partner Telephony from Amazon Connect

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65304e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65304e72 ">To import queues from Amazon Connect:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65304e72 ">Salesforce Voice Contact Center Admin</td>

          </tr>
        </tbody>
      </table>

Before you import:

- Verify that queue management is enabled.
- Verify that your contact center is on version 22.0 or later to support messaging queues.
- Verify that your Amazon Connect routing profiles are configured with the correct channel settings (Voice, Chat, or both).

The import maps Amazon Connect users to Salesforce users based on the Salesforce user ID in each Amazon username. If an Amazon Connect user can’t be mapped, Salesforce skips that user and doesn’t sync the membership.

The import doesn’t delete existing Salesforce contact center queues. It synchronizes queue membership and updates supported objects based on the routing profile’s channel configuration.

During import, Salesforce processes routing profiles in batches of 10 to comply with Amazon Connect’s 10-request-per-second API limit. For contact centers with many routing profiles, the import can take several minutes. You receive an email notification when the import is complete.

The import maps these queue types:

- Voice Only: Queues associated with routing profiles that have only Voice enabled. Salesforce assigns the VoiceCall object as the supported object.
- Messaging Only: Queues associated with routing profiles that have only Chat enabled on the Amazon side. During import, Salesforce assigns both the VoiceCall and MessagingSession objects as supported objects.
- Mixed: Queues associated with routing profiles that have both Voice and Chat enabled. Salesforce assigns both the VoiceCall and MessagingSession objects as supported objects.

1. From Setup, in the Quick Find box, enter Contact Centers, and then select **Amazon Contact Centers**.
2. Click the contact center name to open it.
3. On the contact center details page, click **Import**.
    
    Salesforce begins importing routing profiles and queues from Amazon Connect. Salesforce processes routing profiles in batches of 10. The import creates contact center queues based on Amazon Connect queues, contact center groups based on routing profiles, and maps contact center users to Amazon Connect users.

Wait for the email notification confirming that the import is complete. Salesforce sends the email to the admin who started the import. For large contact centers with many routing profiles, the import can take several minutes.

After import:

- Verify that imported queues have the correct supported objects (VoiceCall, MessagingSession, or both) in the contact center’s queue details.
- Verify that contact center groups are associated with their Amazon Connect routing profiles.
- If needed, add more queues or groups manually. When you add queues to a contact center group, Salesforce automatically updates the routing profile with the correct channels.
- To continuously synchronize changes in your contact center queues and groups with Amazon Connect, keep queue management enabled.
- For contact center groups with messaging queues, configure the maximum concurrent chats value in the group details. This setting controls how many chat sessions each rep in the group can handle at the same time (1–10). The value syncs with the Amazon Connect routing profile.