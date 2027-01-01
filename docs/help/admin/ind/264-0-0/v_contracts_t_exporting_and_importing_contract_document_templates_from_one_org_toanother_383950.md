---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9cf25c6082e8a047d0b08c876c298c0483d62476a3359cac753939be641102a2
title: Exporting and Importing Contract Document Templates from One Org to Another
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_t_exporting_and_importing_contract_document_templates_from_one_org_toanother_383950.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_exporting_and_importing_contract_document_templates_from_one_org_toanother_383950.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0fcac12bb410ef1da08fad8eef7bec5cd4a6a3db9447087c1b97ef289445ce37
description: "You can export a document template from one org and import it into another org. There are some limits to this functionality:"
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Exporting and Importing Contract Document Templates from One Org to Another

You can export a document template from one org and import it into another org. There are some limits to this functionality:

- You cannot import section conditions. You must reconfigure conditional sections in the imported document template.
- Because Salesforce references images by ID, images are not valid in the new org. You must re-create the images in the new org.
- For any custom sections, move the custom class to the new org before you import the document template. Importing the document template will fail if the org cannot find the custom class.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/images/icon_note.png)
    
    Note
    
    If you are upgrading from Vlocity CLM release 11.4 or previous, you must upgrade your existing document template records before exporting a document template.
    
    In the **Execute Anonymous** window, execute the following script:
    
    ```
    List<vlocity_cmt__DocumentTemplate__c> templates= [SELECT Id, Name, vlocity_cmt__VersionNumber__c, CreatedDate, vlocity_cmt__ExternalID__c FROM vlocity_cmt__DocumentTemplate__c];
    if(templates != null && templates.size() > 0)
    {
       for(vlocity_cmt__DocumentTemplate__c t: templates )
       {
          if( String.isBlank(t.vlocity_cmt__ExternalID__c) )
          {
             t.vlocity_cmt__ExternalID__c = t.Name + '/' + t.vlocity_cmt__VersionNumber__c + '/' + userInfo.getOrganizationName()+ '/' + t.CreatedDate.getTime();
          }
       }
       update templates;
    }
    ```

- **[Exporting a Contract Document Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_t_exporting_a_contract_document_template_383965.htm&release=264.0.0&type=5)**  
    Export contract document templates in a DataPack and add to libraries or other Salesforce orgs.
- **[Importing a Contract Document Template](https://help.salesforce.com/s/articleView?id=ind.v_contracts_importing_a_contract_document_template.htm&release=264.0.0&type=5)**  
    Import contract document templates from other sources to help you work more efficiently.