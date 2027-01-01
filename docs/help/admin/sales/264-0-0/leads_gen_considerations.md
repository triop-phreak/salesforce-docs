---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ed2128b6fc15141b7231fa22a395d7486c5b520bdbad20926ef335382f1ea8ca
title: Considerations for Generating Leads
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/leads_gen_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.leads_gen_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a953e7e8c53f691f97a8b1d7cc6210bacfb1cc1b1e8ed3b7d535132720f4a5b
description: Before generating leads with Web-to-Lead or LinkedIn Lead Gen, review a few key points.
products:
  - Sales Cloud
release: "264"
---
# Considerations for Generating Leads

Before generating leads with Web-to-Lead or LinkedIn Lead Gen, review a few key points.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## Web-to-Lead

- Date and currency fields captured online are formatted based on your Default Locale and Currency Locale settings.
- The limit for Web-to-Lead requests is 500 requests per day. If the number exceeds the limit, the Default Lead Creator specified in Setup receives an email informing them the daily limit has been exceeded.
- If a new lead can’t be generated due to errors in your Web-to-Lead setup, Salesforce Customer Support is notified so we can help you correct it.
- Salesforce provides the standard Web-to-Lead form but doesn’t support viewing or editing forms. To modify a Web-to-Lead form, update the HTML code on your website directly or create another form.
- Salesforce runs field validation rules before creating records via Web-to-Lead. If any field values aren’t valid, no lead record is created.
- All universally required fields must have a value before Salesforce can create a record via Web-to-Lead.
- Salesforce doesn’t support Rich Text Area (RTA) fields on Web-to-Lead forms. If you use RTA fields on your forms, any information you enter in them is saved as plain text when the lead is created.
- Salesforce retains the original format of email addresses for web-generated leads. For example, JohnDoe@gmail.com is saved as is, not as johndoe@gmail.com.
- Web-to-Lead forms don’t validate the email address field. To validate email addresses of web-generated leads, create a validation rule for the Email field on leads.

## LinkedIn Lead Gen

- Before you turn on LinkedIn Lead Gen, turn on Web-to-Lead. Turn off reCAPTCHA for Web-to-Lead.
- To make sure that leads are created in Salesforce from LinkedIn, assign a Default Lead Creator in Setup.
- The limit for leads added from LinkedIn is 500 leads per day. If the number exceeds the limit, the Default Lead Creator specified in Setup receives an email with the additional leads.
- Changing the field type of fields you map for LinkedIn Lead Gen can cause the mapping to fail.
- Salesforce retains the original format of email addresses for LinkedIn-generated leads. For example, JohnDoe@gmail.com is saved as is, not as johndoe@gmail.com.