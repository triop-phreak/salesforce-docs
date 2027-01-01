---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c044a0e986e36d171ba92d37f4ee904866acd5545f4b25db3f2798863e3e4b5
title: Create a Trigger for the Base Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/os_create_a_trigger_for_the_base_object_182263.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.os_create_a_trigger_for_the_base_object_182263.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 110650841e0c5feebe7bac444ba738e5f265d5e5e37da19d9634fdccf364ef0e
description: The ReportCard trigger ensures that the Report_Card.EnableStateModel setting exists and is set to On, then invokes the processOnCreateActions method. You can rewrite it to work with a different base object.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Create a Trigger for the Base Object

The ReportCard trigger ensures that the Report\_Card.EnableStateModel setting exists and is set to On, then invokes the processOnCreateActions method. You can rewrite it to work with a different base object.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png)

Important

The trigger code uses the namespace `vlocity_ins` for custom objects and fields. If your org has a different namespace, `vlocity_cmt` or `vlocity_ps`, use that instead.

To create a trigger for the Report\_Card\_\_c object:

1. In Setup, click the **Object Manager** tab.
2. In the Quick Find box, type report, then click **Report Card**.
3. Click the **Triggers** tab, then click **New**.
4. Remove all the code in the Apex Trigger tab.
5. Paste the template code into the Apex Trigger tab at the cursor.
    
    ```
    trigger ReportCard on Report_Card__c (after insert)
    {
        vlocity_ins__TriggerSetup__c myCS = vlocity_ins__TriggerSetup__c.getInstance('AllTriggers');
        boolean isTriggerOn = false;
        List<Id> objIds;
        if(myCS!=null)
        {
            vlocity_ins__TriggerSetup__c objStateModelTrigger = vlocity_ins__TriggerSetup__c.getInstance('Report_Card.EnableStateModel');
            boolean isObjStateModelEnabled = true;
            if (objStateModelTrigger != null) {
                isObjStateModelEnabled = objStateModelTrigger.vlocity_ins__IsTriggerOn__c;
            }
            system.debug('Is Report_Card.EnableStateModel enabled? ' + isObjStateModelEnabled);
    
            isTriggerOn = myCS.vlocity_ins__IsTriggerOn__c && isObjStateModelEnabled;
            system.debug('is trigger on? '+isTriggerOn);
        }
        else
        {
            system.debug('Cannot get Custom Setting for Report_Card.EnableStateModel trigger.');
        }
        if(!Trigger.isBefore)
        {
            objIds = new List<Id>();
            if(Trigger.isInsert)
            {
                for(SObject so : Trigger.new)
                {
                    Report_Card__c newObj = (Report_Card__c) so;
                    objIds.add(newObj.Id);
                }
            }
        }
        if(objIds != null && !objIds.isEmpty())
        {
            Map<String, Object> output = new Map<String, Object>();
            Map<String, Object> options = new Map<String, Object>();
            ActionListService.processOnCreateActions(objIds, output, options);
        }
    }
    ```
6. Customize the template code:
    
    - Change `ReportCard` to a trigger name that references a different base object name.
    - Change all instances of `Report_Card__c` to a different base object name.
    - Change all instances of `Report_Card.EnableStateModel` to a different trigger setting name.
    
    If you are creating the Report Card example, leave the template code as is.
7. Click **Save**.

[Create the Email Template for the On Creation Action](https://help.salesforce.com/s/articleView?id=ind.os_create_the_email_template_for_the_on_creation_action_182318.htm&release=264.0.0&type=5 "The On Creation Action uses its own Email Template.")