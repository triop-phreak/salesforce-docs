---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e381502a4fa8d4598ccd95d9da6c61537cadba7d26cec04bdac66654dfc144c
title: Add Description for User-Defined Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_add_description_for_userdefined_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_add_description_for_userdefined_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c4271a9eefb51c046c3d1b18b26ff17b91e07353db1ee1436d19d0d7bf0e5704
description: Add descriptions for user-defined extraction fields. Each description acts as a prompt for generative AI, so precise and clear descriptions improve extraction accuracy.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Add Description for User-Defined Fields

Add descriptions for user-defined extraction fields. Each description acts as a prompt for generative AI, so precise and clear descriptions improve extraction accuracy.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

 
| USER PERMISSIONS NEEDED |   |
| --- | --- |
| To add a description for user-defined fields: | Context Service Admin |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note To modify the prompt description for the seven predefined fields under the Document (Attribute) Fields tab, you must first add these fields as new attributes to your custom persistence mapping with a new name. After that, map those fields to the previously mapped contract fields. Then, add better prompt descriptions in the Additional Field Mapping tab.

1. From Setup, in the Quick Find box, enter Contract Lifecycle Management, and then select **Contracts AI**.
2. Open the extraction template that you want to modify.
3. Go to the **Additional Field Mapping** tab.
    
    The user-defined fields show up under the Additional Field Mapping tab.
4. To modify or add a description, click ![Edit icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/contracts/images/sf_contracts_extraction_template_7.png) next to the custom field.
5. Make your edits.
6. Save your changes.