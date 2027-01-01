---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2f34402f4c4591a290214f29f9b07f6b041527a9be28fbaaa7d22b263453bc4
title: Set Up Salesforce Archiving
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_set_up_salesforce_archiving.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_set_up_salesforce_archiving.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ba27c2f1673542a73fad0fb37b22684d3852efe32a860f4b3d556b41a4c0160
description: Salesforce archiving stores each email copy in the standard Email Message object. This works well for lower-volume sending and makes archived email available in standard CRM views, such as the Case Feed.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Set Up Salesforce Archiving

Salesforce archiving stores each email copy in the standard Email Message object. This works well for lower-volume sending and makes archived email available in standard CRM views, such as the Case Feed.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> Edition or <strong class="uicontrol">Advanced</strong> Edition</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

- Email attachments aren't supported. The HTML body is stored, but attachment IDs aren't included in the Email Message object.
- Email files over 131 KB are truncated.
- Emails that bounce after you set up Salesforce archiving stay in the customer Data Lake Object (DLO).

## Find Salesforce Archive App Information

Salesforce archiving requires the Salesforce Archive app. For Archive app information, contact your account executive. See [Archive App](https://help.salesforce.com/s/articleView?id=xcloud.archive.htm&language=en_US&type=5).

## Verify Custom Fields in the Email Message Object

Email archiving doesn’t support the option to include metadata for required custom fields. Before you turn on archiving, make sure that the Email Message object has the right custom fields settings.

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Select **Email Message**.
3. In **Fields & Relationships**, select the custom field name, and then click **Edit**.
    
    Repeat this step for each custom field.
4. Confirm that **Always require a value in this field in order to save a record** isn't selected.
    
    If that option is selected, email archiving doesn't store the email.

## Configure Salesforce Archiving

Archive and store copies of sent emails in the Email Message object.

1. From Setup, in the Quick Find box, enter Email Archiving, and then select **Email Archiving**.
2. Click **Configure**.
3. Select **Salesforce Archiving** as the archive type, and then click **Next**.
4. Select each completed requirement, and then click **Next**.
5. Click **Done**.