---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83a6f1c857a620f26e36b1e9a46aa6745c106668bae4d4439129a7ef543a96e7
title: Update a Record with SmartFill
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_document_ai_smartfill_update_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_smartfill_update_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0dc56ea836c76bfd22321aef4254d9d21e9d8a57794c415eace211d1bf49ece9
description: Use SmartFill to extract data from a file and suggest updates to mapped record fields. Review the suggested values before applying them to the record.
products:
  - Data 360
release: "264"
---
# Update a Record with SmartFill

Use SmartFill to extract data from a file and suggest updates to mapped record fields. Review the suggested values before applying them to the record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

**Before you begin**

Your Salesforce admin must configure SmartFill for the object and add the **Edit with SmartFill** action to the record page. If the action doesn't appear, contact your Salesforce admin.

1. Open the record that you want to update, and click **Edit with SmartFill**.
2. Choose a file.
    - **Upload from device**: Upload a file from your computer.
    - **Select from attachments**: Choose a file attached to the record.
    - **Import from Salesforce**: Import a file that's stored elsewhere in Salesforce.
3. Click **Next**.
    
    The file and suggested updates appear. SmartFill shows a suggestion for each mapped field.
4. Review each suggested value. If a field already has a value, compare the suggestion with the current value below it.
    - To change a suggestion, edit it.
    - To keep the existing value, click **Keep current**.
    - To extract the data again from the selected file, click **Re-run extraction**.
    - To use a different file, click **Change file**.
5. Click **Apply changes**.
    
    Salesforce updates the record with the values you reviewed.

#### See Also

- [SmartFill for Document AI](https://help.salesforce.com/s/articleView?id=data.c360_a_document_ai_smartfill.htm&release=264.0.0&type=5 "Use SmartFill to extract information from a file and automatically populate fields in a Salesforce record. Admins configure SmartFill for an object in Object Manager, without Apex code or a screen flow. Users can then run it from a record page and review the suggested values before applying them.")