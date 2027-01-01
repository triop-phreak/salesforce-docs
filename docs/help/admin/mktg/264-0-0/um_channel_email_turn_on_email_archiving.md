---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e5c5eac0a70c43037c99adef2ae8ce2847aa04dc51ff52f69347f195435181e7
title: Turn On Email Archiving
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_turn_on_email_archiving.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_turn_on_email_archiving.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fbd48848ef87d9b5b1023b05c0353c33f9b041c0fddaaa7defbe70fc1100945
description: Turn on email archiving to archive sent email by default on the Send Email Message flow element.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Turn On Email Archiving

Turn on email archiving to archive sent email by default on the Send Email Message flow element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> Edition or <strong class="uicontrol">Advanced</strong> Edition</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

Before you turn on email archiving, setup Salesforce Archiving or Data 360 Archiving

1. From Setup, in the Quick Find box, enter Email Archiving, and then select **Email Archiving**.
2. Confirm that you verified the requirements for email archiving.
3. Turn on email archiving.
4. Select whether marketers can choose which sends to archive.
    
    After you turn on email archiving, the Archive Emails option is turned on by default in the Send Email Message flow element.

- Flows that were activated before you turn on archiving don't archive sent email. After you turn it on, save each of those flows as a new version and activate the new version.
- If you let marketers choose which sends require archiving, marketers can turn off archiving in the flow for specific sends. However, after it’s turned off, marketers can’t archive those emails from the related campaign later. See [Send Email Message Marketing Flow Element](https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_send_email_message.htm&type=5&language=en_US).