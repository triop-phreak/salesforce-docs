---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7095fa4fb77a3a2acdfecaa35159bb238e947beaa19029dd73d252f7484b8cb0
title: Guidelines for Using Email to Salesforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_my_email_2_sfdc_guidelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_my_email_2_sfdc_guidelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6466b6044bcdc506f77f9e38f45ee752814d543bbb20d275231cf6c1709b8f4e
description: If you’re using Email to Salesforce, review a few key points for additional information.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Guidelines for Using Email to Salesforce

If you’re using Email to Salesforce, review a few key points for additional information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

## General Guidelines

- For easy access, add your Email to Salesforce address to the address book of your email program.
- When you use Email to Salesforce to save a message as an email activity, the default task type is specified by the Send Email Default setting. To change the default value, edit the Task Type picklist field.
- Emails that come from excluded domains go to My Unresolved Items. From there, manually assign them or leave them unassigned.
- To save a message as an email activity without sending it to another person, forward the email with your Email to Salesforce address in the To field. Make sure that no other email address is in the To, CC, or BCC fields. Salesforce receives a copy of the email and searches the From, To, and CC fields in the forwarded email for the email addresses of your leads and contacts. If any leads or contacts are found, Salesforce saves the email in the Activity History related list on the appropriate record.
- If Email to Salesforce matches an email address to multiple lead or contact records in Salesforce, you can associate the email with all matching records, the oldest record, or the record with the most activity.
- If Email to Salesforce matches an email to multiple opportunity records in Salesforce, the email is included in the activity history on all matching open records.

## Record IDs

- Only the first 5,000 characters of an email body are scanned for record references. Include the entire (ref: ...) tag that specified the comma-separated list of record ID within the first 5,000 characters.
- The record ID is the 15-digit, case-sensitive, alphanumeric code at the end of the URL for a record. For example, if you view the detail page of a campaign record, the URL resembles this one: https://yourInstance.salesforce.com/701D0000000HQZy. The record ID for this record is 701D0000000HQZy.
- You can type record IDs on a separate line or within the email body text if surrounded by (), \[\], or {}. For example: (ref: 701D0000000HQZy). Separate multiple record IDs with commas, for example: ref: 701D0000000HQZy, 801D0000000IRAz, 901D0000000JSBa.