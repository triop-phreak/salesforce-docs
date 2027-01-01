---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7ad2ff32a493d958b4389f673b4b38b1e1bb7423f34055f89cbf2521e4600299
title: Create a PSTN Voice Channel in Salesforce Voice
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/afcc_sv_create_channel.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.afcc_sv_create_channel.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ac1e3dfa517553278bca9bc08f86df3c916f7a8f20a5c114e290dddffeb5eec5
description: Create a voice channel for a toll free or 10-digit long code Public Switched Telephone Network (PSTN) number.
products:
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create a PSTN Voice Channel in Salesforce Voice

Create a voice channel for a toll free or 10-digit long code Public Switched Telephone Network (PSTN) number.

### Required Editions

This article applies to:

Salesforce Voice (Native Telephony)

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the user interfaces, editions, and add-ons that support Voice solutions by Salesforce.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24579e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24579e70 ">To create a PSTN channel for a number:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24579e70 ">
              <p>Agentforce Contact Center Admin (Salesforce Voice) permission set. </p>
              <p style="margin-bottom:0;">Learn how to view <a href="https://help.salesforce.com/s/articleView?id=platform.perm_sets_summary_page.htm&amp;language=en_US" target="_blank">permissions in this permission set</a>.</p>
            </td>

          </tr>
        </tbody>
      </table>

To create a PSTN voice channel, use the one-time setup from Salesforce Go that creates a basic contact center or follow the instructions here. If you follow the instructions here, before you begin, make sure you set up [a queue](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&type=5&language=en_US) or [a flow](https://help.salesforce.com/s/articleView?id=service.omnichannel_create_a_flow.htm&type=5&language=en_US) to route calls to your voice channel.

1. From Setup, use Quick Find to go to **Communication Channels**.
2. In the Channels tab, click **New Channel** and click **Start**.
3. Click **Voice**.
4. Review the information, then click **Next**.
5. Select the phone number to be used for your voice channel. 
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_channels-264-0-0-production-enus/1e1fa39b-7147-4f9c-afc3-43e57441ed53/images/icon_note.png)
    
    Note
    
    Use a [phone number procured from the Communication Channels page](https://help.salesforce.com/s/articleView?id=service.afcc_sv_procure_number.htm&language=en_US). A [number procured from the Agentforce Voice Setup page](https://help.salesforce.com/s/articleView?id=ai.telephony_procure_phone_number.htm&language=en_US) won’t work.
6. If you haven’t already done so, create [a queue](https://help.salesforce.com/s/articleView?id=service.setting_up_queues.htm&type=5&language=en_US) or [a flow](https://help.salesforce.com/s/articleView?id=service.omnichannel_create_a_flow.htm&type=5&language=en_US) to route calls to your voice channel.
7. Select your routing type and add details of the queue or flow.
8. Click **Next**.
9. To set up recording and transcription, follow the instructions here.
10. To finish setting up your voice channel, click **Done**.
11. To review your voice channel, from the **All Channels** tab, select the new channel.
12. At this stage, you can edit the channel name and routing settings.
13. After you complete your changes, click **Activate**.

Your number is now associated with a PSTN voice channel and is ready for use.