---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: acae29df26ac5c60449fbcf450739a1014378b5633e191215cbcd66d1a91c7ad
title: Set Up a Document Selector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_set_up_a_document_selector_371474.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_a_document_selector_371474.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d25f609edaf9aa82e040a8ef15d2f27a1f243119b24b06499868c6539b83b4e2
description: Complete this procedure to return a list of documents to be attached to an envelope to be sent to DocuSign for eSignature for a custom object.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Set Up a Document Selector

Complete this procedure to return a list of documents to be attached to an envelope to be sent to DocuSign for eSignature for a custom object.

1. Create a class that implements **VlocityOpenInterface**. See [Create a Class-Based Interaction Launcher](https://help.salesforce.com/s/articleview?id=ind.os_create_a_class_based_interaction_launcher.htm&type=5) that returns a list of documents.
2. In the **Custom Class Implementation** custom setting, add a new entry for **DocuSignDocumentSelector** with the recipient translator custom class.
    
    ![The Custom Class Implementation Edit page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/docusigndocumentselector.png)
    
    **Sample Default Document Selector Implementation**
    
    ```
    public with sharing class DefaultDocuSignDocumentSelector implements VlocityOpenInterface2
    {
        private static final String NAMESPACE_PREFIX = ApplicationUtilities.getNameSpacePrefix();
    
        public Boolean invokeMethod(
                String methodName,
                Map<String,Object> input,
                Map<String,Object> output,
                Map<String,Object> options)
        {
            Boolean success = true;
            try
            {
                if ('getDocuments'.equalsIgnoreCase(methodName))
                {
                    getDocuments(input, output, options);
                }
            }
            catch(Exception ex)
            {
                Logger.err('DefaultDocuSignDocumentSelector:invokeMethod() error: ' + ex.getMessage());
                throw ex;
            }
            return success;
        }
    
        private void getDocuments(
                Map<String,Object> input,
                Map<String,Object> output,
                Map<String,Object> options)
        {
            if (!input.containsKey('objectId'))
            {
                throw new RequiredParameterNotFoundException(Label.GenericDocuSignParameterNotFound + '  objectId');
            }
    
            Id objectId = (Id) input.get('objectId');
            if (objectId == null)
            {
                 throw new RequiredParameterNullOrEmptyException(Label.GenericDocuSignParameterCannotBeNullOrEmpty + ' objectId');
            }
    
            List<Document__c> docs = [
                SELECT Id, DocumentSourceId__c
                FROM Document__c
                WHERE Objectid__c =: objectId AND DocumentSourceId__c != null
            ];
    
            Set<Id> attachments = new Set<Id>();
            Set<Id> contentVersions = new Set<Id>();
            for (Document__c doc : docs)
            {
                Id sourceId = (Id) doc.DocumentSourceId__c;
                String sourceType = sourceId.getSObjectType().getDescribe().getName().replace(NAMESPACE_PREFIX, '');
                if ('Attachment'.equalsIgnoreCase(sourceType))
                {
                    attachments.add(sourceId);
                }
                else if ('ContentVersion'.equalsIgnoreCase(sourceType))
                {
                    contentVersions.add(sourceId);
                }
                else
                {
                    Logger.err('GenericDocuSignIntegrationService:getDocuments() unsupported sourceType: ' + sourceType);
                }
            }
    
            List<Map<String, Object>> documents = new List<Map<String, Object>>();
            getDocumentsFromAttachment(documents, attachments);
            getDocumentsFromContentVersion(documents, contentVersions);
            
            output.put('documents', documents);
        }
    
        private static void getDocumentsFromAttachment(List<Map<String,Object>> documents, Set<Id> idSet)
        {
            if (!idSet.isEmpty())
            {
                SecurityChecker.canQuery(Attachment.SObjectType);
    
                List<Attachment> attachments = [
                    SELECT Id, Name
                    FROM Attachment
                    WHERE Id IN : idSet
                ];
    
                Integer documentId = documents.size();
    
                for (Attachment attachment : attachments)
                {
                    Map<String, Object> document = new Map<String, Object> {
                        'name' => attachment.Name,
                        'sourceId' => attachment.Id,
                        'fileExtension' => attachment.Name.substringAfterLast('.'),
                        'documentId' => String.valueOf(++documentId),
                        'sourceType' => 'Attachment'
                    };
    
                    documents.add(document);
                }
            }
        }
    
        private static void getDocumentsFromContentVersion(List<Map<String,Object>> documents, Set<Id> idSet)
        {
            if (!idSet.isEmpty())
            {
                SecurityChecker.canQuery(ContentVersion.SObjectType);
    
                List<ContentVersion> contentVersions = [
                    SELECT Id, Title, FileExtension
                    FROM ContentVersion
                    WHERE Id IN : idSet
                ];
    
                Integer documentId = documents.size();
    
                for (ContentVersion contentVersion : contentVersions)
                {
                    Map<String, Object> document = new Map<String, Object> {
                        'name' => contentVersion.Title,
                        'sourceId' => contentVersion.Id,
                        'fileExtension' => contentVersion.FileExtension,
                        'documentId' => String.valueOf(++documentId),
                        'sourceType' => 'ContentVersion'
                    };
    
                    documents.add(document);
                }
            }
        }
    
        class RequiredParameterNotFoundException extends Exception {}
    
        class RequiredParameterNullOrEmptyException extends Exception {}
    }
    ```