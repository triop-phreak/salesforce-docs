---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3b045933f370e2f44e1b202ddf172c19e9c0dcaa37771e3e3b35ea549c8b11a5
title: Authorization Form Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/authorization_form_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.authorization_form_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b751ff020bcf45de60495d9539db6edb74b1b8d7d4e4424d52329b21642f6d4
description: Keep track of data related to authorization forms, such as terms of service, privacy policy, and other consent forms. Each authorization form object stores different data. You can use them together to create a full picture of your customer’s consent to the authorization form.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Authorization Form Objects

Keep track of data related to authorization forms, such as terms of service, privacy policy, and other consent forms. Each authorization form object stores different data. You can use them together to create a full picture of your customer’s consent to the authorization form.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: all editions</td></tr></tbody></table>

## Authorization Form

Stores the name, version, and effective dates of the authorization form. You can use the revision number to determine if you’re using the current version. You can also link to a default authorization form text record to use if text isn’t available for a specific language.

## Authorization Form Consent

Tracks information related to each customer’s consent to the authorization form. Indicates the individual that consented and when, how, and to which version of the authorization form.

## Authorization Form Data Use

Optionally, you can connect an authorization form to one or more [data use purpose](https://help.salesforce.com/s/articleView?id=platform.data_use_purpose_fields.htm&release=264.0.0&type=5 "Represents a category that defines the reason for contacting an individual. For example, billing, marketing, or surveys.") records. Indicate the data use purpose associated with the form, such as billing or marketing, and its corresponding legal basis.

## Authorization Form Text

Manages the text associated with the authorization form. You can create multiple text versions for the same authorization form to support different languages, regions, and situations. You can also include a summary to describe the form’s purpose and display to customers when asking for their consent.