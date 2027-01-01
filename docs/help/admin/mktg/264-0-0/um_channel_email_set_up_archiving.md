---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 564cdb868f7453cbe23f8cc85b50b2e6b47d93a3728e68753fda2aedc127ef43
title: Set Up Email Archiving in Unified Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_set_up_archiving.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_archiving.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9978c16f5dc02f27c06d50ef52b8d871ce0b6b55006c744f65ff37bb66d47d49
description: Save copies of all sent emails for regulatory, legal, and auditing compliance. Use Salesforce archiving for up to 100,000 emails a day. For higher volumes, use Data 360 archiving.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Email Archiving in Unified Messaging

Save copies of all sent emails for regulatory, legal, and auditing compliance. Use Salesforce archiving for up to 100,000 emails a day. For higher volumes, use Data 360 archiving.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> Edition or <strong class="uicontrol">Advanced</strong> Edition</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

- **[Set Up Salesforce Archiving](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_salesforce_archiving.htm&release=264.0.0&type=5)**  
    Salesforce archiving stores each email copy in the standard Email Message object. This works well for lower-volume sending and makes archived email available in standard CRM views, such as the Case Feed.
- **[Set Up Data 360 Archiving](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_data_360_archiving.htm&release=264.0.0&type=5)**  
    Data 360 archiving stores each email copy as a file in an unstructured data lake object (UDLO). A metadata record points to the file. Use it when the send volume is higher than the Email Message object supports. Files are stored in a customer-hosted Microsoft Azure Blob Storage container that you connect to Data 360.
- **[Turn On Email Archiving](https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_turn_on_email_archiving.htm&release=264.0.0&type=5)**  
    Turn on email archiving to archive sent email by default on the Send Email Message flow element.