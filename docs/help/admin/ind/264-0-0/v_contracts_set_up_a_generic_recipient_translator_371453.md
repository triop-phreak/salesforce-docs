---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01983f15dbed6121a5406a4524bfcbe2fc849242c5fe99d226eb40433d8a70ae
title: Set Up a Generic Recipient Translator
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_contracts_set_up_a_generic_recipient_translator_371453.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_contracts_set_up_a_generic_recipient_translator_371453.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 088674979875102e0626f1a515ce291cf5f4ada0e62cc3a0c00100532c06666f
description: Complete this procedure to translate a recipient’s email notification to a specific language using a provided locale code.
products:
  - Contract Lifecycle Management
  - Cross Cloud
release: "264"
---
# Set Up a Generic Recipient Translator

Complete this procedure to translate a recipient’s email notification to a specific language using a provided locale code.

1. Create a class that implements **VlocityOpenInterface**. This must return a map containing the **recipients** property with a list of recipients from the type **genericDocuSignObject.Recipient** that contains the appropriate locales for translation. See [Create a Class-Based Interaction Launcher](https://help.salesforce.com/s/articleview?id=ind.os_create_a_class_based_interaction_launcher.htm&type=5).
2. In the **Custom Class Implementation** custom setting, add a new entry for **GenericDocuSignRecipientTranslator** with the recipient translator custom class.
    
    ![The Custom Class Implementation Edit page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-contract_lifecycle_mgmt_vlocity-264-0-0-production-enus/9a3a6484-03ca-4279-b7c9-17d0b4c6cd87/contract_lifecycle_mgmt_vlocity/images/genericdocusignrecipienttranslator.png)
    
    **Sample Default Recipient Translation Implementation**
    
    ```
    public class DefGenericDocuSignRecipientTranslator implements VlocityOpenInterface2
    {
        /**
         */
        public Boolean invokeMethod(String methodName,
                                    Map<String,Object> inputMap,
                                    Map<String,Object> outputMap,
                                    Map<String,Object> optionsMap)
        {
            Boolean success = true;
            try
            {
                if (methodName == 'getTranslatedEmailMsg')
                {
                    getTranslatedEmailMsg(inputMap,outputMap,optionsMap);
                }
            }
            catch(Exception ex)
            {
                success = false;
                throw ex;
            }
            return success;
        }
    
        private void getTranslatedEmailMsg(
            Map<String,Object> inputMap,
            Map<String,Object> outputMap,
            Map<String,Object> optionsMap)
        {
            List<Object> recipients = (List<Object>)inputMap.get('recipients');
            String recipientType = (String)optionsMap.get('recipientType');
    
            Logger.dbg('DefGenericDocuSignRecipientTranslator:getTranslatedEmailMsg() recipients' + JSON.serialize(recipients));
            Logger.dbg('DefGenericDocuSignRecipientTranslator:getTranslatedEmailMsg() recipientType: ' + recipientType);
             
            //Default implementation is go over all the recipients and change the locale to English
            List<Object> translatedRecipientsList = new List<Object>();
            for (Object recipient: recipients)
            {
                Map<String, Object> recMap = (Map<String, Object>) recipient;
                translatedRecipientsList.add(recMap);
            }
            outputMap.put('recipients', translatedRecipientsList);
        }
    }
    ```