---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 10cb3e4b32da91152f31b92ce87c3a9bd1d9e8d166990108667c23c1ca76d247
title: Assign Object Permissions for Intelligent Document Reader
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/intelligent_document_reader_object_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_object_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 964b06dea49c5b2420fce67023dd1b726046b45d4315de5d29bef7171d0b8d81
description: Give users access to the objects they need for Intelligent Document Reader.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Assign Object Permissions for Intelligent Document Reader

Give users access to the objects they need for Intelligent Document Reader.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Consumer Goods Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Manufacturing Cloud, Media Cloud, Net Zero Cloud, Nonprofit Cloud, Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.intelligent_document_reader_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Intelligent Document Reader, which requires the Intelligent Document Reader add-on.">View product and edition availability.</a></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Intelligent Document Reader is available with the Intelligent Document Reader add-on license.</td></tr></tbody></table>

Give users Create, Read, Edit, and Delete permissions to these objects that handle document data.

- Document Checklist Item
- Location
- Received Document
- OCR Document Scan Result

To keep the ownership of related records in sync, define the same user permissions and queue configuration for the Received Document object and the OCR Document Scan Result object.

#### See Also

- [Object Permissions](https://help.salesforce.com/s/articleView?id=platform.users_profiles_object_perms.htm&type=5&language=en_US)