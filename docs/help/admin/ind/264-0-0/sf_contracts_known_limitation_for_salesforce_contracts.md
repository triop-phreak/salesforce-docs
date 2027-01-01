---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0ff63d18b99be713faaabea7c85da060eb987b0203da371a7949b67f52448ce8
title: General Considerations for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_known_limitation_for_salesforce_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_known_limitation_for_salesforce_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2723d68ace89bd7e2ede8df4713fdb15bfed51bc7eb09d8d96b555bc2a424110
description: Here's a list of known limitations for Salesforce Contracts.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# General Considerations for Salesforce Contracts

Here's a list of known limitations for Salesforce Contracts.

- Salesforce doesn't recommend using Salesforce Contracts and Vlocity Contract Lifecycle Management applications in the same org. Doing so, can negatively impact contract authoring and contract lifecycle management functionalities.
- Contract document templates that use custom classes aren't supported .
- Salesforce Contracts UI isn't supported in the Salesforce mobile app.
- Customers who upgrade from Spring ’24 to Summer ’24 face an issue where the document viewer doesn’t load the generated document. To resolve this, you must set the field-level security for the Document Type field to view the generated document. See [Set Field-Level Security for Document Type in Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracs_set_field-level_security_for_document_type.htm&release=264.0.0&type=5 "Set the field-level security for the Document Type field so that users can view generated documents in the document viewer.").
- In Restriction Rules and Scoping Rules, under Record Criteria, picklist fields behave in this way:
    - Community and Portal users: For Contract object, multi-select picklist values can be selected to support Salesforce Contracts use cases where records are viewed but not edited. This behavior ensures that Contract Search and related features work consistently without introducing errors when editing records. Multi-select can also be configured for objects such as Opportunity, Quote, or custom objects, however, only a single picklist value should be selected in these cases. See [Restriction Rule Considerations](https://help.salesforce.com/s/articleView?id=platform.security_restriction_rule_considerations.htm&type=5&language=en_US) and [Scoping Rule Considerations](https://help.salesforce.com/s/articleView?id=platform.security_scoping_rule_considerations.htm&type=5&language=en_US).
    - All other user types: Multi-select picklists can be configured for any object. However, multi-select criteria isn't supported, so only a single picklist value should be selected.