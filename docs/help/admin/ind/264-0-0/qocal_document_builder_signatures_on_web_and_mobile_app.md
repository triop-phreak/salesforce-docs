---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa48db542e47ad7e3d02872aef609b05f661661710c1d86d2fa9c9bca2405326
title: Capture Signatures on Web and Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/qocal_document_builder_signatures_on_web_and_mobile_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.qocal_document_builder_signatures_on_web_and_mobile_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f6b3f71f2166b317dfaea92c544b843564376e1945e1ad7f0024472469053e5c
description: Add a digital signature to a quote PDF in the office or in the field. Signatures help make quote PDFs legally binding and professional. Capture signatures on the web or in the Salesforce mobile app.
products:
  - Revenue Cloud
release: "264"
---
# Capture Signatures on Web and Mobile App

Add a digital signature to a quote PDF in the office or in the field. Signatures help make quote PDFs legally binding and professional. Capture signatures on the web or in the Salesforce mobile app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud where Quotes are enabled</td></tr></tbody></table>

Before a user can sign a document, make sure that the template is configured to support it. The signature component for quotes is only available in FSL enabled orgs. Follow the [Document Builder](https://help.salesforce.com/s/articleView?id=service.fs_document_builder_about.htm&type=5&language=en_US) set up steps to add a signature component to your template.

1. Go to a quote record and follow the [Generate PDF Document](https://help.salesforce.com/s/articleView?id=ind.qocal_generate_quote_document_doc_builder.htm&type=5&language=en_US) steps.
2. In the edit preview mode, review your quote details.
3. Click the **Add Signature**button. In the signature window, enter your **Full Name.**
4. Use either of the signature methods:
    1. Text-Based: Select to have your typed name converted into a stylized digital signature.
    2. Manual: Use your mouse (web) or finger or stylus (mobile app) to manually draw your signature.
5. Click **Save**. The signature is reflected within the document editor view.
6. Click **Preview PDF** to see the paginated view of the document with the signature positioned.
7. Click **Create PDF** to save the signed document to the quote’s related list.