---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 306e818871070359039d0cdd9d868e5e056bde99ec6552512ec71da85af41ca4
title: Merge Field Tips
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/merge_fields_tips.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.merge_fields_tips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0c1c2ecd38bdb2478884097105efdaa5c73234809c89064ae1894009f8f6acd9
description: Here are a few pointers for getting the most out of merge fields.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Merge Field Tips

Here are a few pointers for getting the most out of merge fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The available merge fields vary according to which Salesforce edition you have.</td></tr></tbody></table>

To make sure you’re using the correct syntax, select merge fields from the merge field picker.

- To use a merge field as the destination of a link, insert the merge field after http://.
- Salesforce rounds decimal values referenced in merge fields on email templates to three digits regardless of locale.
- You can store the name of an account, contact, or lead in your organization’s default language (the local name), in addition to the account or user’s default language (the standard name). If the local name is blank, the standard merge field name is used.
- To reference a standalone file, use `$Resource.<resource_name>`, where <resource\_name> is the name you specified when you uploaded the resource.
- If you're using the Translation Workbench to translate custom field names, users can look up merge fields in their chosen language.
- You can’t use a lookup field as a merge field in an email template. You can, however, create a hidden formula field on the page layout that pulls the value from the lookup field. Then include the hidden field in the email template.