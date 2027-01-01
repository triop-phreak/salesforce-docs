---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa1eeb775c002c37a55855f09f2501d3bc53b1a6aeeaa27beb70665527a241f5
title: Set Up Apex Trigger for Customer Community User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_set_up_apex_trigger_for_customer_community_user_375394.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_apex_trigger_for_customer_community_user_375394.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a8bfa5ff47aba5287c116a3c97afa28ae795cc5bdbbbf24ec677e101e460e5e
description: To support document generation for customer community users, you must set up an apex trigger. The apex trigger checks for changes when you upload or replace a document in the template or when you create a document template.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Set Up Apex Trigger for Customer Community User

To support document generation for customer community users, you must set up an apex trigger. The apex trigger checks for changes when you upload or replace a document in the template or when you create a document template.

Before setting up the trigger, you must extract the network Id from the All Sites you created for your customer community. You must then replace the linked entity Id in the code with the network Id.

1. Retrieve the linked entity Id or network Id.
    1. From Setup, in the Quick Find box, enter Digital Experiences.
    2. Click **All Sites**.
    3. Right-click on the Customer Community Site URL and click **Copy Link Address**.
    4. Paste the URL in a text editor to extract the network Id. The Id in the URL is the linked entity Id or network Id that you’ll append in the apex code. For example, https://<mydomain>.my.salesforce.com/servlet/networks/switch?networkId**\=0XXX00000000xxxx**.
2. Create a Apex Trigger.
    1. From the Setup menu, choose **Developer Console**.
    2. From the Developer Console, click **File** > **New** > **Apex Trigger**.
    3. Enter these details:
        
        - Name: DocumentTemplateContentSharingTrigger
        - sObject: %%namespace%%\_\_DocumentTemplate\_\_c
            
            Replace %%namespace%% with the package namespace.
    4. Click **Submit**.
    5. Paste the following code into the dialog box.
        
        ```
        trigger DocumentTemplateContentSharingTrigger on %%namespace%%__DocumentTemplate__c (before update) {
            if(Trigger.isBefore){
             if(Trigger.isUpdate){
                for (SObject so : Trigger.old)
                {
                    beforeUpdate(so, Trigger.newMap.get(so.Id));
                }
             }
            }
                 
            public void beforeUpdate(SObject oldSo, SObject so)
            {
                %%namespace%%__DocumentTemplate__c thisVersion = (%%namespace%%__DocumentTemplate__c)so;
                %%namespace%%__DocumentTemplate__c oldData = (%%namespace%%__DocumentTemplate__c)oldSo;
                 
                System.debug('::oldData.%%namespace%%__TemplateContentDocumentId__c::' +oldData.%%namespace%%__TemplateContentDocumentId__c);
                System.debug('::thisVersion.%%namespace%%__TemplateContentDocumentId__c::' +thisVersion.%%namespace%%__TemplateContentDocumentId__c);
                 
         
                if(oldData.%%namespace%%__TemplateContentDocumentId__c != thisVersion.%%namespace%%__TemplateContentDocumentId__c){
                    ContentDocumentLink cdl = new ContentDocumentLink();
                    cdl.ContentDocumentId = thisVersion.%%namespace%%__TemplateContentDocumentId__c;
                    cdl.LinkedEntityId = '<LinkedEntityId>'; //You can have this queried and pass the value dynamically
                    cdl.ShareType = 'V';
                    insert cdl;
                }
            }
        }
        ```
    6. Replace '<LinkedEntityId>' with the network Id that you copied from All Sites in the code.
    7. Replace %%namespace%% with the package namespace in the code.
    8. Click **Execute**.