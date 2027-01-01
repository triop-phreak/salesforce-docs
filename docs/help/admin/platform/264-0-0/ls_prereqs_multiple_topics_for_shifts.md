---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5bf5fcf98a0f4a5a44074439aba8f49b2eb5de1803276f3422e5e94d95d14e3a
title: Prerequisites to Enable Multiple Topics for Shifts Setting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_prereqs_multiple_topics_for_shifts.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_prereqs_multiple_topics_for_shifts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c86cdc7619eca212b78d8098a64c621fcf8926a5b31ddf56df750e4714a83256
description: The Multiple Topics for Shifts feature uses the Shift Work Topic junction object to manage topics supported by shifts. Salesforce Scheduler flows and APIs also use this junction object. Before you enable the Multiple Topics for Shifts setting, migrate information related to supported topics from shift records to shift work topic records and clear the existing work type and work type data.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Prerequisites to Enable Multiple Topics for Shifts Setting

The Multiple Topics for Shifts feature uses the Shift Work Topic junction object to manage topics supported by shifts. Salesforce Scheduler flows and APIs also use this junction object. Before you enable the Multiple Topics for Shifts setting, migrate information related to supported topics from shift records to shift work topic records and clear the existing work type and work type data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. Migrate existing data by using the developer console.
    
    - Here’s an example Apex code that migrates the work type groups and the shift associations when the Salesforce Scheduler for Health Cloud option is disabled.
        
        ```java
        Integer countOfShifts = [SELECT COUNT() FROM Shift];
        
        //If shift records are more than 50,000
        for(Integer i=0; i>=0; i=countOfShifts-50000) {
            List<ShiftWorkTopic> shiftWorkTopics = new List<ShiftWorkTopic>();
            for(Shift shiftRecord : [Select Id, WorkTypeGroupId From Shift Where Id NOT IN (SELECT ShiftId FROM ShiftWorkTopic) LIMIT 50000]){
                ShiftWorkTopic swtRecord = new ShiftWorkTopic();
                swtRecord.ShiftId = shiftRecord.Id;
                if(shiftRecord.WorkTypeGroupId == null){
                    swtRecord.AreAllTopicsSupported  = true;
                } else {
                    swtRecord.WorkTypeGroupId = shiftRecord.WorkTypeGroupId;
                }
                shiftWorkTopics.add(swtRecord);
            }
            insert shiftWorkTopics;
        }
        ```
    - Here’s an example Apex code that migrates the work type and the shift associations when the Salesforce Scheduler for Health Cloud option is enabled.
        
        ```java
        Integer countOfShifts = [SELECT COUNT() FROM Shift];
        
        //If shift records are more than 50,000
        for(Integer i=0; i>=0; i=countOfShifts-50000) {
            List<ShiftWorkTopic> shiftWorkTopics = new List<ShiftWorkTopic>();
            for(Shift shiftRecord : [Select Id, WorkTypeId From Shift Where Id NOT IN (SELECT ShiftId FROM ShiftWorkTopic) LIMIT 50000]){
                ShiftWorkTopic swtRecord = new ShiftWorkTopic();
                swtRecord.ShiftId = shiftRecord.Id;
                if(shiftRecord.WorkTypeId == null){
                    swtRecord.AreAllTopicsSupported  = true;
                } else {
                    swtRecord.WorkTypeId = shiftRecord.WorkTypeId;
                }
                shiftWorkTopics.add(swtRecord);
            }
            insert shiftWorkTopics;
        }
        ```
2. Use this code to clear the existing work type and work type data.
    
    ```java
    Integer countOfShifts = [SELECT COUNT() FROM Shift];
    
    //If shift records are more than 50,000
    for(Integer i=0; i>=0; i=countOfShifts-50000) {
        List<Shift> shiftRecords = new List<Shift>();
        for(Shift shiftRecord : [Select Id, WorkTypeId, WorkTypeGroupId From Shift Where WorkTypeId != null OR WorkTypeGroupId != null LIMIT 50000]){
            Shift shift = new Shift();
            shift.Id = shiftRecord.Id;
            shift.WorkTypeId = null;
            shift.WorkTypeGroupId = null;
            shiftRecords.add(shift);
        }
        update shiftRecords;
    }
    ```