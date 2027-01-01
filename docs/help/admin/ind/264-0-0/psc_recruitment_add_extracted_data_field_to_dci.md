---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8fc8923607a387e0d4e067e94a6d699549de1349f0c0c4547494a1cf5a9861dd
title: Configure the Extracted Data Field
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_add_extracted_data_field_to_dci.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_add_extracted_data_field_to_dci.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ccf22a4aeb319c5bbc2c5fa2db1f4dd74604243d9f9a59708cfd5dadf1154fea
description: Set field-level security and add the Extracted Data field to the Document Checklist Item page layout so that users can view data that Unstructured Document Processing extracts from documents.
products:
  - Public Sector
release: "264"
---
# Configure the Extracted Data Field

Set field-level security and add the Extracted Data field to the Document Checklist Item page layout so that users can view data that Unstructured Document Processing extracts from documents.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

#### See Also

- [Page Layouts](https://help.salesforce.com/s/articleView?id=platform.customize_layoutcustomize_lex.htm&type=5&language=en_US)
- [_Public Sector Developer Guide:_ DocumentChecklistItem](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/sforce_psc_api_objects_documentchecklistitem.htm)

## Set Field-Level Security for the Extracted Data Field

Set field-level security on the Extracted Data field on the Document Checklist Item object so that users can view the data that Unstructured Document Processing extracts.

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. Select **Document Checklist Item**.
3. Select **Fields and Relationships**, and then select **Extracted Data**.
4. Select **Set Field-Level Security** and configure access for the relevant profiles, and click **Save**.

## Add the Extracted Data Field to the Document Checklist Item Page Layout

Add the Extracted Data field to the Document Checklist Item page layout so users can view extracted data on the record.

1. From Setup, go to **Object Manager**.
2. Find and open **Document Checklist Item**.
3. Click **Page Layouts**, and then open the relevant layout.
4. In the Fields panel, find **Extracted Data** and drag it to the Information section.
5. Save the layout.