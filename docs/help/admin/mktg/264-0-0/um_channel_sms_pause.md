---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 101b6700dda7437d0b90ed010087eccef0b86862ecbf9a69e469349c05d14407
title: Pause Traffic in a Unified SMS Channel
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_sms_pause.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_sms_pause.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 27af175d69c76d26ba479757761a5a08c1f60429f6ef6a3420742beb4eea0a12
description: To troubleshoot your channel configurations, pause your messaging traffic. You can pause all traffic to the channel, or just pause sent or received messages via Flow and access to bots and human agents.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Pause Traffic in a Unified SMS Channel

To troubleshoot your channel configurations, pause your messaging traffic. You can pause all traffic to the channel, or just pause sent or received messages via Flow and access to bots and human agents.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

1. In Setup, in the Quick Find box, enter SMS Codes, and then select **SMS Codes**.
2. Click the SMS code that you want to deactivate.
3. Click **Deactivate** next to one or both applications.
4. Save your changes.

When traffic is paused, SMS can’t be sent from or to the number in question. Agents and bots receive errors if they try to send messages, and automated outbound or campaign messages aren’t delivered. Agents can mark open messaging sessions as inactive if you intend to resume traffic within 48 hours. The number is still associated with your channel in Salesforce, and it isn’t available for use in another channel or with a different business service provider.

When you’re ready to resume traffic, activate the capabilities on the same page in Setup. After 48 hours of paused traffic, all open sessions are ended. If traffic is resumed before 48 hours pass, agents and bots can continue to handle their open sessions.