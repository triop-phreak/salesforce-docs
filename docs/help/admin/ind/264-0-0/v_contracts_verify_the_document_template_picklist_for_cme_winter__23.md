---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2b46f8c4cf2c29f07006ccb9837e2f9dd1a5b196ebd9a44e5e1776b434abd220
title: Verify the Document Template Picklist for CME Winter '23 and Later Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_verify_the_document_template_picklist_for_cme_winter__23.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_verify_the_document_template_picklist_for_cme_winter__23.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 41228f2759ca27289e5f5ff01df5244cd32cacf01230bc0ff3dc6533fc384bbf
description: Most likely you already have document template picklist set up with these values. From the type column check to make sure that you do have the appropriate picklist values configured, and if not add them.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Verify the Document Template Picklist for CME Winter '23 and Later Releases

Most likely you already have document template picklist set up with these values. From the type column check to make sure that you do have the appropriate picklist values configured, and if not add them.

1. From Setup, in the Quick Find box, enter Objects.
2. Click **Object Manager**.
3. Click **Document Template Section**.
4. On the left-hand side, click **Fields & Relationships**.
5. In the Field Label column, click **Type**.
6. Scroll down to the Values section.
7. Verify that the following values are listed, and add them if not.
    
      
    | Values | API Name | Default |
    | --- | --- | --- |
    | Context | Context | Unchecked |
    | Clause | Clause | Unchecked |
    | Conditional | Conditional | Unchecked |
    | Signature | Signature | Unchecked |
    | Image | Image | Unchecked |
    | Item | Item | Unchecked |
    | Embedded Template | Embedded Template | Unchecked |
    | Custom | Custom | Unchecked |
    | Repeating Content | Repeating Content | Unchecked |