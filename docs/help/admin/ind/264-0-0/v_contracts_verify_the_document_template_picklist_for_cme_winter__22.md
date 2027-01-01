---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86187a58c7961dfb2e6f4639316e8a0b609127eb6b3cd0514c280705d2be7608
title: Verify the Document Template Picklist for CME Winter '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_verify_the_document_template_picklist_for_cme_winter__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_verify_the_document_template_picklist_for_cme_winter__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a922b85aaa4f01bff6717987fe6280382da6beb152bb85ac8d33973d8e17c1e3
description: Most likely you already have document template picklist set up with these values. From the type column check to make sure that you do have the appropriate picklist values configured, and if not add them.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Verify the Document Template Picklist for CME Winter '22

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