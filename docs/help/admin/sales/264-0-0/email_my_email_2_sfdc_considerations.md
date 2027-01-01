---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5efa49cb6dd78aa00bbfd71c6ad690b1bf5e2beaae203e9f8709ac4fde4d7444
title: Considerations for Using Email to Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_my_email_2_sfdc_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_my_email_2_sfdc_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d7fd8c356fa061f77e8749f03ee8d1d7419f614fd04c236d31a58e12ed7ab6f
description: Before you use Email to Salesforce, consider a few key points.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Using Email to Salesforce

Before you use Email to Salesforce, consider a few key points.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

## General Considerations

- Use Email to Salesforce to capture email sent with external email applications such as IBM® Lotus Notes® and Microsoft® Outlook® and with webmail such as Gmail® and Yahoo! Mail®.
- Email to Salesforce attempts to match the email address in the To or CC fields with the one in the Email standard field. Email to Salesforce doesn’t support matching on custom email fields.
- Salesforce ignores invalid IDs or IDs for records that you don’t have read access to.
- Email to Salesforce is required to use the Add Email feature with Salesforce for Outlook. Disabling one feature disables the other. With Salesforce for Outlook, you add emails via Add Email and Send and Add, not the BCC field.
- If you enter a recipient’s email address in the BCC field, the owner of the address receives the email, but the email isn’t related to records that contain the email address.

## Limits

- The maximum number of email addresses that Email to Salesforce can match is 50. If the combined number of addresses in the To and CC fields exceeds this limit, Email to Salesforce processes only the first 50 unique addresses in the email.
- Email to Salesforce can create a maximum of 50 email activities for each email that it receives. It can relate up to 50 contacts to each email task record.
- Some limits depend on whether you’re using Salesforce Classic or Lightning.
    
      
    | Limit | Salesforce Classic | Lightning |
    | --- | --- | --- |
    | Limit for a file attached directly to the related list | 25 MB | 2 GB |
    | Limit for an outgoing email including all attachments | 25 MB | 25 MB |
    | Number of file attachments | More than 10 files can be attached when sending an email. | Up to 10 file attachments when sending an email. If Salesforce Inbox is enabled, you can include up to 50 attachments. |
    
    For each matching record, attachments that are sent with the email are duplicated, which affects your data size limit. Attachments that aren’t added to the outgoing email are listed in a confirmation email that you receive from Salesforce.
- Email text and HTML are truncated to 131 KB. Anything after that length is truncated.