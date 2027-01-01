---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4835636a3406cd4922180e049d1f6eb6c38d00bc85b64a3d0479047ea7b794ab
title: Configure Messaging During a Support Session for Unified WhatsApp
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_whatsapp_message_session_window.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_whatsapp_message_session_window.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2fdbc670586391480821df1487b8136d2a20a0129a1e0c5fecfc7b3aab1330b3
description: Specify whether a message is sent to customers while they work with Service Cloud support. You can prevent customers from receiving promotional or other low-priority content during conversations with an agent or bot. This feature is available for only Unified WhatsApp numbers.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Configure Messaging During a Support Session for Unified WhatsApp

Specify whether a message is sent to customers while they work with Service Cloud support. You can prevent customers from receiving promotional or other low-priority content during conversations with an agent or bot. This feature is available for only Unified WhatsApp numbers.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Lightning Experience</strong></td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: </p>
              <ul>
                <li><strong>Enterprise</strong> and <strong>Unlimited</strong> Editions for Service Cloud</li>

                <li><strong>Growth</strong> or <strong>Advanced</strong> Editions Marketing Cloud Next</li>

                <li><strong>Pro+</strong>, <strong>Corporate+</strong>, and <strong>Enterprise+</strong> Editions for Marketing
                  Cloud Engagement</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

1. In Journey Builder, in a running journey, click the WhatsApp activity to edit.
2. Click **Edit**.
3. On the Message Configuration tab, select a value from the Message Timing dropdown list.
    - **Not During Active Session**—If the messaging user is actively engaged with an agent or bot, the message isn't sent. This option is the default setting.
    - **Not During Open Session**—If the messaging user has an open session with an agent or bot, the message doesn’t send.
    - **Anytime**—The message is sent regardless of session status.
4. Click **Summary**, and then click **Done**.