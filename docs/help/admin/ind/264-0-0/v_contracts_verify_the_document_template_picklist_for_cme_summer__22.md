---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0f96d3f13deb15572f823b2675c02d77bb88afdd603a84ff09f2b8113a3493f7
title: Verify the Document Template Picklist for CME Summer '22
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_verify_the_document_template_picklist_for_cme_summer__22.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_verify_the_document_template_picklist_for_cme_summer__22.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 18e5499082b35cb4192eed8a6577c1d78da45d77e2e66764ae01b6b8bd77511b
description: Most likely you already have document template picklist set up with these values. From the type column check to make sure that you do have the appropriate picklist values configured, and if not add them.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Verify the Document Template Picklist for CME Summer '22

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