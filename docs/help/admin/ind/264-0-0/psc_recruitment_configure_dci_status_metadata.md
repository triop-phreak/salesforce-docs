---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8d50b431b1367e8ec593cdfcf5da6b72b8e39f37a9ec4e7917ace56b08d2d230
title: Verify the Document Status Custom Metadata Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_configure_dci_status_metadata.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_configure_dci_status_metadata.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9f66e0b156288f044e4bb1870fbab0614e5f1cdc6e00033d532222c787ea9256
description: Confirm that the Document Checklist Item (DCI) Status custom metadata type deployed when you enabled the Document AI for Public Sector org setting. If the metadata type is missing, create it manually.
products:
  - Public Sector
release: "264"
---
# Verify the Document Status Custom Metadata Type

Confirm that the Document Checklist Item (DCI) Status custom metadata type deployed when you enabled the Document AI for Public Sector org setting. If the metadata type is missing, create it manually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Enabling Document AI for Public Sector automatically deploys the DCI Status custom metadata type. Verify that the deployment succeeded. If the metadata type is missing, create it manually.

1. From Setup, go to **Custom Code** > **Custom Metadata Types**.
2. Look for a custom metadata type with the label **DCI Status** and the API name `DCI_Status__mdt`.
    
    If the metadata type exists, no further action is required.
3. If the metadata type is missing, create it with the label DCI Status and the API name `DCI_Status__mdt`.
4. Add a custom field with these values.
    1. Label: Status
    2. Field Name: `Status__c`
    3. Data Type: Text
    4. Length: 20
5. Create these records.
    1. Label: Create; Status value: New
    2. Label: Delete; Status value: Rejected
6. Grant access to this metadata type via the relevant profile or permission set.

#### See Also

- [Custom Metadata Types](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_about.htm&type=5&language=en_US)