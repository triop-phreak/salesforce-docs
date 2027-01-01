---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cce8736b3bae05cba60191dcbfb224e34cb589bb8aca632a144a902b84b453d2
title: Automate Custom Activity Record Creation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_timeline_custom_activities_setup_apex.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_custom_activities_setup_apex.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91b55c2f8f010d663838702524fa435c6c70b84476160320dc46f7acb9bb304b
description: Automate container record creation and maintenance to keep them in sync and visible on the activity timeline whenever users create, update, or delete custom activity records. While you can implement this automation for using Flow, Apex, or other supported automation tools, this topic provides instructions for implementing it by using Apex.
products:
  - Life Sciences
release: "264"
---
# Automate Custom Activity Record Creation

Automate container record creation and maintenance to keep them in sync and visible on the activity timeline whenever users create, update, or delete custom activity records. While you can implement this automation for using Flow, Apex, or other supported automation tools, this topic provides instructions for implementing it by using Apex.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d148874e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d148874e68 ">To automate container record creation:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d148874e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

## Customize the Sample Code

Update the sample code to match your requirements.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important Keep the variable names in the `FieldDTO` class (`fieldAPIName`, `fieldValue`, and `relatedRecordName`) exactly as written, including their capitalization. These names are case-sensitive. If you change them, you prevent activity details from showing correctly in the Life Sciences Cloud mobile app. You can modify the other logic as needed.

- Replace Custom\_Activity\_\_c with the API name of your custom child object. For example, if you created a custom object to represent congress meetings, replace Custom\_Activity\_\_c with Congress\_Meeting\_\_c wherever applicable.
- Replace Account\_Activity\_\_c with the API name of your container custom object.
- Replace the sample fields (Status\_\_c and Start\_Time\_\_c) with existing fields from your org that you want to appear in the timeline.
- Make sure that all required fields are available in the container object and the validation rules are met. If not, container record creation can fail during trigger execution.

## Create the Trigger Service Apex Class

Create a trigger service apex class to generate records for the parent custom object that each corresponds to the child custom objects.

1. From Setup, select **Developer Console**.
2. Click **File** | **New** | **Apex Class**.
3. For Name, enter CustomActivityTriggerService.
4. For sObject, select the custom activity.
5. In the CustomActivityTriggerService.aptx file, enter the sample code. Customize the code as needed.
    
    ```java
    public class CustomActivityTriggerService {
    
       // INSERT: create container rows
       public static void onAfterInsert(List<Custom_Activity__c> newList) {
           List<Account_Activity__c> toInsert = new List<Account_Activity__c>();
    
           for (Custom_Activity__c r : newList) {
               toInsert.add(buildActivity(r));
           }
           insert toInsert;
       }
    
       // UPDATE: update existing container rows (match by Entity_Id__c + Entity_Type__c)
       public static void onAfterUpdate(Map<Id, Custom_Activity__c> newMap) {
           List<Account_Activity__c> existing = [
               SELECT Id, Entity_Id__c
               FROM Account_Activity__c
               WHERE Entity_Type__c = :SObjectType.Custom_Activity__c.name
               AND Entity_Id__c IN :newMap.keySet()
           ];
    
           List<Account_Activity__c> toUpdate = new List<Account_Activity__c>();
           for (Account_Activity__c a : existing) {
               Custom_Activity__c r = newMap.get((Id)a.Entity_Id__c);
               Account_Activity__c updated = buildActivity(r);
               updated.Id = a.Id; // important: turns it into an update
               toUpdate.add(updated);
           }
    
           if (!toUpdate.isEmpty()) update toUpdate;
       }
    
       // DELETE: delete container rows
       public static void onAfterDelete(Set<Id> deletedIds) {
           List<Account_Activity__c> toDelete = [
               SELECT Id
               FROM Account_Activity__c
               WHERE Entity_Type__c = :SObjectType.Custom_Activity__c.name
               AND Entity_Id__c IN :deletedIds
           ];
           if (!toDelete.isEmpty()) delete toDelete;
       }
    
       // Helper to build the container record consistently
       private static Account_Activity__c buildActivity(Custom_Activity__c r) {
           return new Account_Activity__c(
               Account__c = r.Account__c,
               Event_Date_Time__c = System.now(), // stored in UTC internally
               Title__c = r.Name,                 // safer default than hardcoded text
               Subtitle__c = null,
               Entity_Id__c = r.Id,
               //ensure that the custom activity name is also added to the 'Entity Type' picklist of Account Activity
               Entity_Type__c = SObjectType.Custom_Activity__c.name,
               Entity_Subtype__c = null,
               Event_Data__c = JSON.serialize(new ObjectEventData(r))
           );
       }
    
       private class ObjectEventData {
           public List<FieldDTO> fields;
           public ObjectEventData(Custom_Activity__c record) {
               fields = new List<FieldDTO>();
    
               // Please note - the fields added here should EXIST on the custom object. These are the
               //fields that will show up on activity timeline.
               //Format should be (fieldAPIName, fieldValue) -> relatedRecordName is optional
    
               fields.add(new FieldDTO('Name', record.Name));
    
               // OPTIONAL (doc should tell users to replace with real fields in their org):
               // fields.add(new FieldDTO('Status__c', String.valueOf(record.get('Status__c'))));
           }
       }
    
       private class FieldDTO {
           public String fieldAPIName;
           public String fieldValue;
           public String relatedRecordName;
           public FieldDTO(String fieldAPIName, String fieldValue) {
               this.fieldAPIName = fieldAPIName;
               this.fieldValue = fieldValue;
           }
           public FieldDTO(String fieldAPIName, String fieldValue, String relatedRecordName) {
               this(fieldAPIName, fieldValue);
               this.relatedRecordName = relatedRecordName;
           }
       }
    }
    ```
6. Save your changes.

## Create the Apex Trigger

Create the Apex trigger that makes sure that after you create a record for a custom activity, the related parent custom activity record is automatically created.

1. From Setup, select **Developer Console**.
2. Click **File** | **New** | **Apex Trigger**.
3. For Name, enter CustomActivityTrigger.
4. In the CustomActivityTrigger.aptx file, enter the sample code and customize it as needed.
    
    ```java
    trigger CustomActivityTrigger on Custom_Activity__c (after insert, after update, after delete) {
        if (Trigger.isAfter && Trigger.isInsert) {
            CustomActivityTriggerService.onAfterInsert(Trigger.new);
        }
        if (Trigger.isAfter && Trigger.isUpdate) {
            CustomActivityTriggerService.onAfterUpdate(Trigger.newMap);
        }
        if (Trigger.isAfter && Trigger.isDelete) {
            CustomActivityTriggerService.onAfterDelete(Trigger.oldMap.keySet());
        }
    }
    ```
5. Save your changes.

- The sample Apex implementation creates container records for new source activity events but doesn't manage updates or deletions for existing records. To support these scenarios, extend the logic to match your business requirements.
- This implementation maintains a 1:1 relationship between each activity and container record by using the Entity\_Type\_\_c and Entity\_Id\_\_c fields.