---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2cc14b1c51dbc7f4293a8a893b6177a16c5be3266ac62fccecfa4f13ade7c87d
title: Considerations for Sending Classic Email Templates in Salesforce Classic
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/email_send_classic_templates_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.email_send_classic_templates_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fc5f8cfdbd56adfe81af254f2902ba20874983d637f7100cc1b8d23ff19050b1
description: Before you send Classic email templates, consider a few key points.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Considerations for Sending Classic Email Templates in Salesforce Classic

Before you send Classic email templates, consider a few key points.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except <strong>Essentials</strong>.</td></tr></tbody></table>

- When authoring an email, you can choose a predefined template for the message. To personalize your message, you can include merge fields that are replaced with information from the Salesforce record when the email is sent. For example, your company can use a standard template to communicate solution information to customers with cases. Your Salesforce admin can maintain company-wide templates, and you can maintain your own templates.
- Email templates give you access only to the fields that are accessible to you via your page layout and field-level security settings. (Field-level security is available in Professional, Enterprise, Unlimited, Performance, and Developer Editions.)
- If your template contains a merge field for which no data exists in a particular record, that field doesn’t appear in the email that you send. To find such blank fields, modify your recipient list view to search for the merge fields that you’re using in your template. Then enter the criterion “<field> equals,” leaving the third field blank. Edit those records that have blank fields before you send email.
- If you modify an email template, your changes affect the HTML version of the template.
- You can’t modify custom email templates.
- To reduce the overall load time for the merge field dropdown, grant users the View Setup and Configuration permission or delete unnecessary custom fields from your org.