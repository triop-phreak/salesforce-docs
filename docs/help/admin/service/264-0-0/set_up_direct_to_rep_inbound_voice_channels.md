---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c81acca17e878ddfd2c94fb4d159660249af288a22822c7bda89f240790fc83f
title: Set Up Direct-to-Rep Inbound Voice Channels
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/set_up_direct_to_rep_inbound_voice_channels.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.set_up_direct_to_rep_inbound_voice_channels.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: aebe2782a5ef110d42302a88655c8c2a9a496e8dae3ee0223069a8221509a934
description: Route customer calls directly to a designated representative through Direct-to-Rep inbound voice channels. Give callers immediate access to the right rep, creating a faster, more direct customer experience.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Direct-to-Rep Inbound Voice Channels

Route customer calls directly to a designated representative through Direct-to-Rep inbound voice channels. Give callers immediate access to the right rep, creating a faster, more direct customer experience.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;type=5&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d146261e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d146261e63 ">To route customer calls:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d146261e63 ">Agentforce Contact Center Admin (Salesforce Voice) Permission Set</td>

          </tr>
        </tbody>
      </table>

1. Procure a phone number.
2. From Setup, enter Communication Channels in the Quick Find box, then select **Communication Channels**.
3. Click **New Channel**.
4. Click **Start**.
5. Select **Voice** and click **Next**.
6. On the Add a procured number and specify routing screen, configure the following settings:
    
    1. Phone Number: Select the procured phone number from the drop-down list.
    2. Call Routing Type: Select **User**.
    3. User: Manually type the user's full name in the search field.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)
        
        Note The User field does not display a drop-down menu by default. As you type, up to ten matching users are displayed based on their full names. Each result shows the user’s full name, with their username displayed below it.
    4. To view or create a user, click **Go to Users** to create a new one.
    5. Routing Configuration: Select a routing configuration from the drop-down list.
    6. Click the **Go to Routing Configurations** to create a new one.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)
    
    Note
    
    When a caller dials the number, the default Welcome Message configured in Media Management is played, followed by the Call Recording Message (if recording is enabled) and Queue Music until a Rep answers the call.
    
    If the Rep is unavailable or does not answer, the call continues to ring for the customer. The Rep does not have a decline option and can either accept the call or leave it unanswered.
    
    Admins can update the default Welcome Message, Call Recording Message, and Queue Music in Media Management. The Welcome Message can also be configured to use the same message as the Queue Welcome Message.
7. Click **Next**.
8. Complete any optional call recording and transcription settings, then click **Done**.

## Manage and Edit Channel Routing Details

1. In the Communication Channels setup node, select the newly created Voice Channel record to open the Channel Details page.
2. Review the Omni-Channel Routing section:
    
    - Click the hyperlinked user name to navigate directly to that user's record page.
    - Click the hyperlinked routing configuration name to navigate directly to its configuration detail page.
3. To modify routing parameters, click **Edit** in the Omni-Channel Routing section:
    
    - Clear the existing target user and type to search for another eligible user.
    - Select a different Routing Configuration from the drop-down list.
    - Change the Routing Type (for example, select Omni-Queue to route calls to a queue instead of an individual user).
4. Click **Save**.