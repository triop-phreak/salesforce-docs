---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4cf276382a68e1d3231cd9c1a66024153a1806552cf558b80cdcefd1878bb44
title: Intelligent Form Reader for Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_form_reader.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_form_reader.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a5df79281d7e4d1a30f9a44bdc0eb0857310c7ffa03f2f5938e16f4e6ab512c
description: Intelligent Form Reader provides optical character recognition to automatically extract data from financial documents. You specify the data’s source form, then map the fields in the form to the equivalent fields in Salesforce. Use the extracted information to create or update record fields or to verify existing data. For example, check a birthdate in Salesforce against the birthdate in a scanned passport.
products:
  - Financial Services
release: "264"
---
# Intelligent Form Reader for Financial Services Cloud

Intelligent Form Reader provides optical character recognition to automatically extract data from financial documents. You specify the data’s source form, then map the fields in the form to the equivalent fields in Salesforce. Use the extracted information to create or update record fields or to verify existing data. For example, check a birthdate in Salesforce against the birthdate in a scanned passport.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions where Financial Services Cloud is enabled</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note To use Intelligent Form Reader features with your AWS account, use Intelligent Document Reader. For more information, see [Intelligent Document Reader](https://help.salesforce.com/s/articleView?id=ind.fsc_intelligent_document_reader.htm&release=264.0.0&type=5 "Use optical character recognition to automatically extract data with Amazon Textract using your AWS account. Specify the document type that can be associated with the form, upload the form, and map the form’s fields to a Salesforce object’s fields. For example, you can specify that a customer’s asset amount in a bank statement must be stored in the Amount field of the account’s AssetsAndLiabilities record. The extracted information can be used to create or update record fields, or to verify data that's already in the org. For example, you can check a person’s birth date against the birth date in their scanned passport.").

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Amazon Textract Analyze ID is not compatible with Intelligent Form Reader and Intelligent Document Reader for Financial Services Cloud. If the setting is turned on, the data may not be extracted.

To learn how to enable intelligent form reader and configure settings, Create an external and named credential, Create aws account, and assign permission sets, see [Intelligent Form Reader](https://help.salesforce.com/s/articleView?id=ind.form_reader.htm&type=5&language=en_US).