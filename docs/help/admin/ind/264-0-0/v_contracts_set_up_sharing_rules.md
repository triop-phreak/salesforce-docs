---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 27a24104dba8951477536d5e559abd60142ce24d9b3be4a25747397ec0770b28
title: Set Up Sharing Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_set_up_sharing_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_sharing_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9d7990d1437579726737312a23435d7468490ace38360dfd3b97effbd98f04c3
description: Sharing rules grants guest users read access to records, according to the rule.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Set Up Sharing Rules

Sharing rules grants guest users read access to records, according to the rule.

You can create sharing rules based on your business needs. The details of the sharing rules are specific to your organization, but you must carefully review the [Guest User Security Restrictions](https://help.salesforce.com/s/articleview?id=ind.comms_guest_user_security_restrictions.htm&type=5) before you expose records to guest users.

The guest users require the following sharing rules to run the [Using the docGenerationSample/singleDocxLwcGuestUser Omniscript](https://help.salesforce.com/s/articleView?id=ind.v_contracts_using_the_docgenerationsample_singledocxlwcguestuser_omniscript.htm&release=264.0.0&type=5 "For guest users, this sample Omniscript generates one document from your Microsoft Word .docx document templates or your Microsoft PowerPoint .pptx document templates.").

For document generation, you must create the following types of sharing rules:

- Document templates
    
    You must set up a sharing rule for guest users to access document templates. You can design a sharing rule that shares only the document templates that guest users require.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    Document templates don’t contain sensitive data; rather, this is metadata about generating documents and not specific to any customer.
    
    **Example of Document Template Sharing Rule**
    
    This example displays how you create a sharing rule that allows the guest user to access all the document templates with the name beginning with the word "Guest."
    
    ![The Field is set to Name, the Operator is set to starts with, and the Value is set to Guest.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/documenttemplatesharingrule.png)
- Opportunity
    
    You must set up a sharing rule for Opportunity to give the guest user access to see quotes because **Quote** is a child object of **Opportunity**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    Even though Opportunity and Quote are objects that contain sensitive information, when sharing those records created by the guest user with the guest user, encrypted IDs are used. The guest user doesn’t own those records.
    
    **Example of Opportunity Sharing Rule**
    
    This example displays how you create a sharing rule that allows the guest user to access all the quote records that are child records of Opportunities with the name beginning with the word "Guest."
    
    This sharing rule is dependent on the user creating an opportunity and quote with the name beginning with the word "Guest" because Opportunity is the parent object of Quote.
    
    ![The Field is set to Opportunity Name, the Operator is set to starts with, and the Value is set to Guest.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/opportunitysharingrule.png)
- Vlocity Omniscript
    
    You must create a sharing rule to allow guest users to read the Omniscript records.
    
    **Example of Vlocity Omniscript Sharing Rule**
    
    This example displays a sharing rule that gives the guest user access to an Omniscript named "Single Doc - DOCX (LWC - Guest User)."
    
    ![The Field is set to Name, the Operator is set to equals, and the Value is set to Single Doc - DOCX (LWC - Guest User).](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/vlocityomniscriptsharingrule.png)
- Vlocity Data Mapper Bundle
    
    You must create a sharing rule to give guest users access to read the Data Mappers that are associated with document templates and Omniscripts.
    
    **Example of Vlocity Data Mapper Bundle Sharing Rule**
    
    This example displays a sharing rule that gives the guest user access to all Data Mappers with a specific Owner Id.
- Vlocity Data Mapper Map Item
    
    You must create a sharing rule to give users access to read the Data Mappers map items that are associated with document templates and Omniscripts.
    
    **Example of Vlocity Data Mapper Map Item Sharing Rule**
    
    This example displays a sharing rule that gives the guest user access to all Data Mappers that have the Map Group Name beginning with the word "Guest."