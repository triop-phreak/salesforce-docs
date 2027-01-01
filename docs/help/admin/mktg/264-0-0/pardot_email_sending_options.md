---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2884b148e0e7001bf5e488f82858988db41c481333ad045ca38de041884bd94b
title: Sender and Reply-To Options
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_email_sending_options.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_email_sending_options.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 22ddabbb3e10634c60257548af86e000f4b82c74e59ef2089463404fde660640
description: You can configure a sender and a custom reply-to address for your classic email in Account Engagement. The sender is the name and email address that appears in a prospect’s inbox. Optionally, you can specify a different email address to receive replies from your prospects. If you don’t specify a reply-to email address, Account Engagement uses the sender email address.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Sender and Reply-To Options

You can configure a sender and a custom reply-to address for your classic email in Account Engagement. The sender is the name and email address that appears in a prospect’s inbox. Optionally, you can specify a different email address to receive replies from your prospects. If you don’t specify a reply-to email address, Account Engagement uses the sender email address.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <span>All Account Engagement Editions</span></td></tr></tbody></table>

The options for choosing a sender and a reply-to address are the same. Only the Sender address is required.

The last sender in a sender hierarchy must be either a Specific User with a verified email domain or General User with a verified email domain. If the Specific User or General User sender email address doesn't include a [verified email domain](https://help.salesforce.com/s/articleView?id=mktg.mcae_email_add_domain.htm&language=en_US), an error occurs in the editor, preventing you from saving or sending the email or email template.

At the time of the email send, the sender hierachy is reviewed, starting at the top. The first sender found in the hierarchy that has an email address with a verified email domain is considered valid, and the email sends from that email address.

If no senders in the hierarchy are found to be valid, the email doesn’t send, resulting in a failed email send. You can learn more about failed email sends [here](https://help.salesforce.com/s/articleView?id=mktg.mcae_failed_email_sends_report.htm&language=en_US).

![Screenshot showing the sender and reply-to address options in the classic builder.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/pardot/images/mcae_classic_email_sender_address.png)

General User

Enter the sender’s name and email address. Avoid role-based addresses that are often caught by spam filters. For example, don’t use sales@ or admin@ addresses.

Specific User

Select an Account Engagement user from the dropdown.

Assigned User

The email uses the address of the user that the prospect is assigned to.

Account Owner

The email uses the address of the user that owns the prospect’s account. The current Account Owner only displays in Account Engagement after it’s synced from Salesforce.

Prospect CRM User Custom Field

Select a CRM User custom field from the dropdown. The email uses the address of the CRM User displayed on the prospect record. You can learn more about using CRM User custom fields [here](https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_send_from_crm_user.htm&language=en_US).