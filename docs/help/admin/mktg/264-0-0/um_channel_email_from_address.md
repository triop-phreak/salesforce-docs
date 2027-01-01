---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5cff50748624c60cb6dc1c2eb9ddfd95da6034945c59e0d8b6cfb7e76cf89425
title: Authenticate a From Address for Unified Messaging
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/um_channel_email_from_address.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.um_channel_email_from_address.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7051e5c18334ed555fc28f95f740a052d733ce229c29d402e677f0f89b894a89
description: Add an authenticated From address using an authenticated domain when sending messages from a Unified Messaging email channel. This address appears in the From section of all emails sent from this channel.
products:
  - Marketing
  - Service Cloud
  - Digital Engagement
release: "264"
---
# Authenticate a From Address for Unified Messaging

Add an authenticated From address using an authenticated domain when sending messages from a Unified Messaging email channel. This address appears in the From section of all emails sent from this channel.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Lightning Experience</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>Salesforce <strong class="uicontrol">Enterprise</strong> and <strong class="uicontrol">Unlimited</strong> Editions for Service Cloud AND Enterprise and Unlimited Editions with Marketing Cloud Next <strong class="uicontrol">Growth</strong> and <strong class="uicontrol">Advanced</strong> Editions</span></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Not supported in <span>Government Cloud Plus</span></td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter Authenticated From Addresses, and then select **Authenticated From Addresses**.
2. Click **Add From Addresses**.
3. Enter a Display Name value.
    
    The Display Name is who the email appears to be sent from.
4. Enter the username portion of the address, and then select an authenticated domain.
    
    The username is the part of the email address that comes before the @, such as username@example.com.
5. Save your changes.

After the process is complete, your From address is ready for use.