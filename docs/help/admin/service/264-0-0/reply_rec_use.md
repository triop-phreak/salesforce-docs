---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7eb3fec3873d881aa9fd1b2d05a95319cb546abf48938fe0dc8462eae58dd900
title: Use Reply Recommendations in the Lightning Service Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/reply_rec_use.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.reply_rec_use.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 310459a212c3e7d58874a8c29ed86b1b6d20eb82138dc863510a72fb0973b609
description: When you’re managing multiple chats or helping a customer in need, having the correct reply available makes your job easier. Einstein Reply Recommendations suggests relevant replies during chat and messaging sessions so that you can insert them into your conversations with customers.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Use Reply Recommendations in the Lightning Service Console

When you’re managing multiple chats or helping a customer in need, having the correct reply available makes your job easier. Einstein Reply Recommendations suggests relevant replies during chat and messaging sessions so that you can insert them into your conversations with customers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110122e58">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110122e58 ">To view and act on Einstein Reply Recommendations:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110122e58 ">Einstein Reply Recommendations User permission set AND Read access to the Quick
            Text folder containing the published replies</td>

        </tr>
      </tbody>
    </table>

## Where and when do reply recommendations show up?

Recommended replies appear in the Einstein Replies component of the Chat and Messaging tabs in the Lightning Service Console. Einstein recommends replies as soon as your customer sends the first message in a chat or messaging session. The recommendations are refreshed each time the customer sends a new message. You don’t need to click the chat window to refresh the recommendations.

The top of the Einstein Replies component shows you when the recommendations were last refreshed. The reply that’s estimated to work best appears at the top of the list. When you end the chat, replies stop appearing.

![Einstein Replies component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/reply_recommendations/err_replies_in_console.png)

## How do I use the recommended replies?

- To use a reply that fits your situation, click to send it to the customer in your chat. Make sure to click it only one time.
- To modify the reply, click **Edit**, make your changes, and click **Post**.
- To reject a reply, click **Not Helpful** to help Einstein Reply Recommendations learn when to recommend it.

![Reply action buttons](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/reply_recommendations/err_reply_actions.png)

## What happens when I’m switching between multiple chats or messaging sessions?

When working with multiple chats, click the top-right icon to dock or pin the Einstein Replies component in the corner of the console.

![Einstein Replies component header with dock icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/reply_recommendations/err_dock_icon.png)

When it’s docked, you can send replies from any console subtab. The docked component shows replies for the current tab’s open chat or messaging session.

![Console with Einstein Replies component docked during an active chat](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/reply_recommendations/err_docked.png)

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_tip.png)

Tip Use the header bar actions to minimize, maximize, or close the docked component. The header bar also shows the transcript number of the open chat or messaging session for your current tab.

In docked mode, you can interact with recommended replies even if the conversation isn’t visible from your current subtab.

## I don’t see the Einstein Replies component.

Check with your admin. Make sure that:

- Einstein Reply Recommendations is enabled
- You have access to the Quick Text folder containing the replies
- You have the Einstein Reply Recommendations User permission set
- Your console layout includes the Einstein Replies component, which is added automatically to the Chat and Messaging tabs

## The Einstein Replies component isn’t recommending replies.

Check with your admin. Replies are recommended only if:

- Replies were published to Quick Text
- Your Einstein Reply Recommendations model is active
- Recommendations aren’t paused
- A chat or messaging session is open
- The responses score above the confidence threshold

## I see duplicate replies.

Let your admin know so that the admin can remove or edit the duplicates. Duplicates can occur if:

- A reply was published to quick text more than once
- Highly similar replies weren’t edited or removed during publishing
- Your admin created a new quick text reply for Einstein to recommend and it’s similar to one that was already published
- You have access to multiple quick text folders with matching replies