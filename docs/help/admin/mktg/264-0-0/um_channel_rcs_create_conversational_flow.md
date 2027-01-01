---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34e58c4de905300f2a815616141cc6872644fab05b8435327dfb8557e69ec5ca
title: Create a Conversational Flow for RCS Messages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_rcs_create_conversational_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_rcs_create_conversational_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a1b669a959413c6149288c9b2f6cd8b993b19021efb1292efe93cf5e7f05f700
description: To send RCS messages, evaluate customer replies, and automatically route the conversation based on their response, build a segment-triggered flow.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Create a Conversational Flow for RCS Messages

To send RCS messages, evaluate customer replies, and automatically route the conversation based on their response, build a segment-triggered flow.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Salesforce Enterprise and Unlimited Editions for Service Cloud and Marketing Cloud Next Growth and Advanced Editions with RCS add-on.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in Government Cloud Plus</td></tr></tbody></table>

1. From the Automation app, select the **Flows** tab and click **New**.
2. Select **Segment-Triggered Flow** and click **Create**.
3. In the Configure Automation Properties panel, select your Data Space.
4. Click **Set Schedule** to determine if the flow runs once or on a recurring basis, then define the start date and frequency.
5. Click the **Start** element on the canvas and click **Select Segment**.
6. Select the audience segment for your RCS message.
7. Optional: Click **Edit** next to Exit Rules to define conditions for when a member stops receiving messages, such as after completing a purchase.
8. On the Flow Builder canvas, click **+** below the Start element, open the Add Element box, and select the **Send RCS Message** action.
    1. Enter a name for your outbound message activity.
    2. Select your RCS agent.
    3. Select the RCS messages.
    4. Select your subscription to manage channel consent.
    5. Set the messaging window details.
9. Directly below the send action, click **+** and select the **Wait Until Event** flow element.
    1. Enter a name for the wait window that's tracking customer replies.
    2. Select the **RCS Response** event.
    3. Select the **Send RCS Message** action.
10. Manage the paths resulting from the wait element split.
    1. For Timeout path, add an End element to automatically close the journey for non-responders.
    2. For the Event Occurs path, proceed to the next step to branch traffic based on incoming text.
11. On the Event Occurs path, click **+** and add a **Decision** element to branch your flow.
12. Configure your outcome rules inside the decision split configuration to generate separate branches: Customer Response and Default Outcome.
13. For Customer Response, define a rule for when a customer responds with an expected keyword, such as YES or a promotional text. Click **+** on this branch, select the **Send RCS Message** action to send an automated reply, and add an End element.
14. For Default Outcome, click **+** on the default branch and select the **Forward conversation to Bot or Agent** action.
    1. Enter a name for the handoff activity.
    2. Select RCS as the channel.
    3. Select the RCS Response wait event you configured earlier.
    4. Map your preference to an autonomous bot or a live support queue, link your context variables to pass the conversation history, and add an End element.
15. Save, test, and then activate the flow.