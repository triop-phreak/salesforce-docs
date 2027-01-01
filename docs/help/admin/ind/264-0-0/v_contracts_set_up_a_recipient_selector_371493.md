---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2a9bb092d57564a0eff07b684c77a84a6db972fe4d96d1f8290e0fbb1eec0f54
title: Set Up a Recipient Selector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_set_up_a_recipient_selector_371493.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_a_recipient_selector_371493.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c7a0a821d09013206ae73e9214eade62f185f2f98dedf752e2a2e9d9592bc4a
description: Complete this procedure to create a list of recipients that will receive the DocuSign envelope for signing or viewing for a custom Generic DocuSign APIGeneric DocuSign APIobject.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Set Up a Recipient Selector

Complete this procedure to create a list of recipients that will receive the DocuSign envelope for signing or viewing for a custom Generic DocuSign APIGeneric DocuSign APIobject.

1. Create a class that implements **VlocityOpenInterface**. See [Create a Class-Based Interaction Launcher](https://help.salesforce.com/s/articleview?id=ind.os_create_a_class_based_interaction_launcher.htm&type=5) that returns a list of recipients.
2. In the **Custom Class Implementation** custom setting, add a new entry for **DocuSignRecipientSelector** with the recipient translator custom class.
    
    ![The Custom Class Implementation Edit page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/docusigncustomrecipientselector.png)
    
    **Sample Default Recipient Selector Implementation**
    
    ```
    public with sharing class DefaultDocuSignRecipientSelector implements VlocityOpenInterface2
    {
        public Boolean invokeMethod(
                String methodName,
                Map<String,Object> input,
                Map<String,Object> output,
                Map<String,Object> options)
        {
            Boolean success = true;
            try
            {
                if ('getRecipients'.equalsIgnoreCase(methodName))
                {
                    getRecipients(input, output, options);
                }
            }
            catch(Exception ex)
            {
                Logger.err('DefaultDocuSignRecipientSelector:invokeMethod() error: ' + ex.getMessage());
                throw ex;
            }
            return success;
        }
    
        private void getRecipients(
                Map<String,Object> input,
                Map<String,Object> output,
                Map<String,Object> options)
        {
            SecurityChecker.canQuery(Contact.SObjectType);
    
            List<Map<String, Object>> recipients = new List<Map<String, Object>>();
    
            List<Contact> contacts = [
                SELECT Id, Name, Email, Phone, Title
                FROM Contact
                LIMIT 1000
            ];
    
            for (Contact contact : contacts)
            {
                if (contact.Email == null) {
                    continue;
                }
    
                Map<String, Object> recipient = new Map<String, Object>();
                recipient.put('id', contact.Id);
                recipient.put('name', contact.Name);
                recipient.put('email', contact.Email);
                recipient.put('title', contact.Title);
    
                recipients.add(recipient);
            }
            
            output.put('recipients', recipients);
        }
    }
    ```