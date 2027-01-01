---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72ec0bb79a20ccba15c5ea4761de283e7e76351d5167d693f0cf4732258c2b98
title: Verify the Document Template Picklist for CME Spring '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_verify_the_document_template_picklist_for_cme_spring__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_verify_the_document_template_picklist_for_cme_spring__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9271f2ce77c3046047225b96347f2b4e5867788c714d2415e0bfba7524c28b8b
description: Most likely you already have document template picklist set up with these values. From the type column check to make sure that you do have the appropriate picklist values configured, and if not add them.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Verify the Document Template Picklist for CME Spring '22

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