---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ce376f72f3cbadbd438da791aa6acdc40b8c0f6c2830fdc22bc672cf6fc3b0e5
title: Export Conversation Transcripts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/Conversation_transcript_export_1.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.Conversation_transcript_export_1.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ba3974853b569d84908e78511d70e26777201926e04f76565afbb6ba7edcb76
description: Salesforce users can export conversation transcripts for Voice, Enhanced Chat, enhanced Facebook Messenger, and enhanced WhatsApp in any production org. Conversation export isn’t supported in sandboxes, and conversation transcripts don’t count towards your Salesforce org’s storage limits and usage calculations.
products:
  - Service Cloud
release: "264"
---
# Export Conversation Transcripts

Salesforce users can export conversation transcripts for Voice, Enhanced Chat, enhanced Facebook Messenger, and enhanced WhatsApp in any production org. Conversation export isn’t supported in sandboxes, and conversation transcripts don’t count towards your Salesforce org’s storage limits and usage calculations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.voice_editions.htm&amp;language=en_US" target="_blank">View supported editions for Voice</a>.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.messaging_editions.htm&amp;language=en_US" target="_blank">View supported editions for Messaging</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d36484e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d36484e66 ">To export conversation transcripts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d36484e66 ">
              <p>Weekly
                Data Export Permission</p>
              <p>OR</p>
              <p>Permission Set having Weekly Data Export
                Permission</p>
              <p style="margin-bottom:0;">OR</p>
              <p style="margin-bottom:0;">System Administrator Profile</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note

- If you let your Salesforce subscriptions expire or contact Salesforce Customer Support to cancel it, we lock your org. You can still export your conversation transcript data while your org is locked if you ask Salesforce Customer Support to temporarily unlock your org, then use the Conversation Transcript Export tool.
- This feature is unavailable for government cloud orgs.
- If your data export fails, the **Export Now** button is disabled for one hour.

1. Add our file storage URLs (https://\*.amazonaws.com, https://storage.googleapis.com/) as a [Trusted URL](https://help.salesforce.com/s/articleView?id=xcloud.security_trusted_urls_manage.htm&type=5&language=en_US).
    1. In the Content Security Policy (CSP) Settings section, for context, select **Lightning Experience pages**.
    2. In the CSP Directives section, select **connect-src (scripts)**.
2. If your Salesforce contract is active, skip to step 3. If you let your Salesforce contract expire, contact Salesforce Customer Support to request a temporary lift on your org’s locked status. When customer support confirms that your org is temporarily in Trial status, proceed to step 3.
3. From Setup, enter Conversation Transcript Export, and click **Conversation Transcript Export.**
4. Click **Export Now** to export your data.
    
    When the export is complete, you'll see one or more download buttons. Separate files are provided for conversation entry, related records, and intelligence signals. If any of these files are larger than 6 GB, they are split into multiple files, each with its own download button. We recommend that you use a text editor or similar tool to verify if the expected number of records are successfully downloaded in the file.
5. Click **Download Data** for each row of data that you want to download.
6. Any data that’s generated in your org after you click **Export Now** in step 4 is not reflected in the export. To capture additional data that’s generated after clicking **Export Now**, wait 7 days to see the Export Now button reappear. At that time, you can re-export your data. Doing so replaces the previous exported data. The related export data and its audit data is available until 30 days from the date of last successful export.

Since this tool is intended for one-time export of your org's full conversation history, you can only use it once every 7 days. Once you bulk export the conversation transcript, you can use an API for incremental data syncs. For other options to access and analyze your conversation data, see

[Accessing Conversation Data](https://developer.salesforce.com/docs/service/messaging-object-model/guide/messaging-object-model-access-data.html).

#### See Also

- [Trailhead: Service and Data 360: Quick Look](https://trailhead.salesforce.com/content/learn/modules/service-and-data-cloud-quick-look)