---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 80acc0a386769d55af0da88ad71bf4f7b653cd1c8773ef77f93edc381c7a1f0f
title: Permission Sets For DocuSign
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_permission_sets_for_docusign.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_permission_sets_for_docusign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 37fad603d67fb150a03c262ad4d0427633a235f3a8efee06edbe753ff2d0703a
description: The system admin must assign either the Contract Management (Salesforce Contracts) or DocGen permission set licenses to your user to send documents for e-signature. Non-Salesforce Contracts users must be assigned a DocGen license.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Permission Sets For DocuSign

The system admin must assign either the Contract Management (Salesforce Contracts) or DocGen permission set licenses to your user to send documents for e-signature. Non-Salesforce Contracts users must be assigned a DocGen license.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contracts-264-0-0-production-enus/67a4c5cc-7136-49b4-a2d3-4785cff7cec9/images/icon_note.png)

Note To assign permission sets to your users, you need CLM Admin User permissions.

   
| Platform License | Permission Set License Label | Permission Sets | Description |
| --- | --- | --- | --- |
| ContractManagement | Contract Lifecycle Management User | CLM Runtime User | Allows users to generate contract documents and send the document for e-signature. |
| DocGen | DocGen Designer | DocGen Designer | Allows users to create document templates, generate documents, and send the document for e-signature. |

You can configure users who must have access to Omnistudio Document Generation business processes such as generating contracts without additional privileges associated with the DocGen Designer license. For more information, see [Personas and Permission Set Licenses for Salesforce Document Generation](https://help.salesforce.com/s/articleView?id=ind.sf_docgen_who_can_use_four.htm&language=en_US).