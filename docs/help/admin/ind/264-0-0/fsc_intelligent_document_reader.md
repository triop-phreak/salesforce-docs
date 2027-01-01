---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3392c691f48325d757c10401414e7b44e9ae6126ea83fba171f22ae782e0128c
title: Intelligent Document Reader for Financial Services Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_intelligent_document_reader.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_intelligent_document_reader.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e764857c036c6f62f3f5119b434c65dd25e45241d31c8d3902436723d2ab6a2d
description: Use optical character recognition to automatically extract data with Amazon Textract using your AWS account. Specify the document type that can be associated with the form, upload the form, and map the form’s fields to a Salesforce object’s fields. For example, you can specify that a customer’s asset amount in a bank statement must be stored in the Amount field of the account’s AssetsAndLiabilities record. The extracted information can be used to create or update record fields, or to verify data that's already in the org. For example, you can check a person’s birth date against the birth date in their scanned passport.
products:
  - Financial Services
release: "264"
---
# Intelligent Document Reader for Financial Services Cloud

Use optical character recognition to automatically extract data with Amazon Textract using your AWS account. Specify the document type that can be associated with the form, upload the form, and map the form’s fields to a Salesforce object’s fields. For example, you can specify that a customer’s asset amount in a bank statement must be stored in the Amount field of the account’s AssetsAndLiabilities record. The extracted information can be used to create or update record fields, or to verify data that's already in the org. For example, you can check a person’s birth date against the birth date in their scanned passport.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_note.png)

Note Amazon Textract Analyze ID is not compatible with Intelligent Form Reader and Intelligent Document Reader for Financial Services Cloud. If the setting is turned on, the data isn’t extracted.

Watch this video to learn how to set up Intelligent Document Reader.

To learn how to enable intelligent document reader, Create an external and named credential, Create aws account, and assign permission sets, see [Intelligent Document Reader](https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader.htm&type=5&language=en_US).