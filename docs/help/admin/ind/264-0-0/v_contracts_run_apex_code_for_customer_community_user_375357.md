---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 48ca9d96641a37f7ddf3f09500e5e2377f0f7c49f88ab9e19015a7a92b0e39d6
title: Run Apex Code for Customer Community User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_run_apex_code_for_customer_community_user_375357.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_run_apex_code_for_customer_community_user_375357.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88c4cd8c5d87cbb8cbb517965ee26bf2f6936a8d183af8989893607ab3df995c
description: Run the apex code to enable customer community users to generate documents. Before running the Apex code, you must make a note of the customer community name from the All Sites, and replace the community name place holder in the code.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Run Apex Code for Customer Community User

Run the apex code to enable customer community users to generate documents. Before running the Apex code, you must make a note of the customer community name from the All Sites, and replace the community name place holder in the code.

1. Make a note of the customer community site name.
    1. From Setup, in the Quick Find box, enter Digital Experiences.
    2. Click **All Sites**.
    3. Make a note of the customer community site name.
2. Run Apex command in Developer Console.
    1. From the Setup menu, choose **Developer Console**.
    2. From the Debug menu, select **Open Execute Anonymous Window**.
    3. Paste the following code into the **Enter Apex Code** dialog box.
        
        ```
        try {
        String delimitedCommunityPortalNames = '<<CUSTOMER COMMUNITY SITE NAME>>'; //(String)options.get('communityPortalNames');
        List<String> communityPortalNames = delimitedCommunityPortalNames.trim().split(',');
        
        List<SObject> communities = Database.query('SELECT Id, Name FROM Network WHERE Name = :communityPortalNames');
        System.debug('communityPortalNames.size() ----> ' + communityPortalNames.size());
        System.debug('communities ----> ' + communities);
        if ( communities != null && communities.size() == communityPortalNames.size() ) {
        
            Map<Id, List<Id>> linkMap = new Map<Id, List<Id>>();
            List<Id> communityIds = new List<Id>();
            for ( SObject community : communities ) {
              communityIds.add((Id)community.get('Id'));
              linkMap.put((Id)community.get('Id'), new List<Id>());
            }
                 System.debug('communityIds ----> ' + communityIds);
            List<ContentDocumentLink> communityContentDocumentLinks = [
              SELECT Id, LinkedEntityId, ShareType, ContentDocumentId
              FROM ContentDocumentLink
              WHERE LinkedEntityId = :communityIds
            ];
                 System.debug('communityContentDocumentLinks ----> ' + communityContentDocumentLinks.size());
            List<%%namespace%%__DocumentTemplate__c> activeDocumentTemplates = [
              SELECT Id, Name, %%namespace%%__TemplateContentDocumentId__c, %%namespace%%__TemplateContentVersionId__c
              FROM %%namespace%%__DocumentTemplate__c
              WHERE %%namespace%%__IsActive__c = true
              AND %%namespace%%__TemplateContentFormat__c IN ('Microsoft Word .DOCX Template', 'Microsoft Powerpoint .PPTX Template')
            ];
        
            System.debug('activeDocumentTemplates ----> ' + activeDocumentTemplates.size());
        
            for ( ContentDocumentLink contentDocumentLink : communityContentDocumentLinks ) {
              if ( linkMap.containsKey(contentDocumentLink.LinkedEntityId ) ) {
                List<Id> contentDocumentIds = linkMap.get(contentDocumentLink.LinkedEntityId);
                contentDocumentIds.add(contentDocumentLink.ContentDocumentId);
                linkMap.put(contentDocumentLink.LinkedEntityId, contentDocumentIds);
              } else {
                List<Id> contentDocumentIds = new List<Id>();
                contentDocumentIds.add(contentDocumentLink.ContentDocumentId);
                linkMap.put(contentDocumentLink.LinkedEntityId, contentDocumentIds);
              }
            }
        
            List<Id> docTemplateContentDocumentIds = new List<String>();
            List<Id> docTemplateContentVersionIds = new List<String>();
            for ( %%namespace%%__DocumentTemplate__c documentTemplate : activeDocumentTemplates ) {
              if ( documentTemplate.%%namespace%%__TemplateContentDocumentId__c != null
                  && documentTemplate.%%namespace%%__TemplateContentDocumentId__c != '' )
              {
                System.debug('activeDocumentTemplates inside if ----> ' + documentTemplate.%%namespace%%__TemplateContentDocumentId__c);
                docTemplateContentDocumentIds.add(documentTemplate.%%namespace%%__TemplateContentDocumentId__c);
              }
              else if ( documentTemplate.%%namespace%%__TemplateContentVersionId__c != null
                    && documentTemplate.%%namespace%%__TemplateContentVersionId__c != '' )
              {
                System.debug('activeDocumentTemplates inside else if ----> ');
                docTemplateContentVersionIds.add(documentTemplate.%%namespace%%__TemplateContentVersionId__c);
              }
              else {
                //Logger.dbg('-----> skipping document template.');
                System.debug('-----> Inside else skipping document template.');
              }
            }
                 
            System.debug('docTemplateContentVersionIds ----> ' + docTemplateContentVersionIds.size());
            List<ContentVersion> contentVersions = [
              SELECT ContentDocumentId
              FROM ContentVersion
              WHERE Id = :docTemplateContentVersionIds
            ];
        
            System.debug('contentVersions ----> ' + contentVersions.size());
        
            for ( ContentVersion contentVersion : contentVersions ) {
              docTemplateContentDocumentIds.add(contentVersion.ContentDocumentId);
            }
        
            System.debug('docTemplateContentDocumentIds ----> ' + docTemplateContentDocumentIds.size());
        
            List<ContentDocumentLink> newContentDocumentLinks = new List<ContentDocumentLink>();
            for ( String templateContentDocumentId : docTemplateContentDocumentIds ) {
              System.debug('Inside for loop, templateContentDocumentId ----> ' + templateContentDocumentId);
              for ( Id linkedEntityId : linkMap.keySet() ) {
                System.debug('Inside internal for loop, linkedEntityId ----> ' + linkedEntityId);
                List<Id> contentDocumentIds = linkMap.get(linkedEntityId);
                if ( !contentDocumentIds.contains(templateContentDocumentId) ) {
                  ContentDocumentLink contentDocumentLink = new ContentDocumentLink();
                  contentDocumentLink.ContentDocumentId = templateContentDocumentId;
                  contentDocumentLink.LinkedEntityId = linkedEntityId;
                  contentDocumentLink.ShareType = 'V';
                  newContentDocumentLinks.add(contentDocumentLink);
                  System.debug('created new contentDocumentLink ----> ');
                }
              }
            }
                 System.debug('after for loop , newContentDocumentLinks ----> '+ newContentDocumentLinks.size());
            insert newContentDocumentLinks;
          }
        } catch ( Exception e ) {
          //output.put('hasErrors', true);
          //output.put('errorMessage', e.getMessage());
          System.debug('errorMessage ----> ' + e.getMessage());
        }
        ```
    4. Replace '<<CUSTOMER COMMUNITY SITE NAME>>' with the actual name of the customer community site that you copied from All Sites in the code.
        
        The customer community site name is case-sensitive.
    5. Replace %%namespace%% with the package namespace in the code.
    6. Click **Execute**.