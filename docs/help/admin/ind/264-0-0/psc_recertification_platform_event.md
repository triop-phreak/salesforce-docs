---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a38dfb3f93bdababdcaed28bade9b83bbec6f95155f463cb03a9762dc727e78d
title: Update the Recertification Status When an Application Is in Review
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recertification_platform_event.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recertification_platform_event.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6fcba36c98b015bc7629fe5160ab5c6689d1f582fbfd4656add67a318821a31f
description: When a recertification application is in review, update the recertification status of the related benefit assignment to In Progress. Define a custom platform event that indicates that a recertification application is in review, and configure an event handler that updates the recertification status of the related benefit assignment when the platform event is published. Subscribe to the platform event by using an Apex trigger.
products:
  - Public Sector
release: "264"
---
# Update the Recertification Status When an Application Is in Review

When a recertification application is in review, update the recertification status of the related benefit assignment to In Progress. Define a custom platform event that indicates that a recertification application is in review, and configure an event handler that updates the recertification status of the related benefit assignment when the platform event is published. Subscribe to the platform event by using an Apex trigger.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d34543e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34543e63 ">To create and edit platform event definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34543e63 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d34543e63 ">To define Apex triggers:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d34543e63 ">Author Apex</td>

          </tr>
        </tbody>
      </table>

## Define a Custom Platform Event

1. From Setup, in the Quick Find box, enter Platform, and then select **Platform Events**.
2. Click **New Platform Event**.
3. Enter these details.
    - Label: BMRecertEvent
    - Plural Label: BMRecertEvents
    - Object Name: BMRecertEvent
4. Save your changes.
5. In the Custom Fields & Relationships list, click **New**.
6. For Data Type, select **Text**, and then click **Next**.
7. Enter these details.
    
    - Field Label: RecordId
    - Length: 50
    
    Field Name is autopopulated.
8. Save your changes.

## Create an Apex Class for the Event Handler

1. From Setup, in the Quick Find box, enter Apex, and then select **Apex Classes**.
2. Click **New**.
3. Paste this class definition into the text box.
    
    ```
    public class SubscribeBMRecertEvent {
        // Implement the event handler method
        @InvocableMethod(label='Handle BMRecertEvent Platform Event')
        public static void handleEvent(List<BMRecertEvent__e> events) {
        for (BMRecertEvent__e event : events) {        
            List<IndividualApplication> recordsToUpdate = [SELECT Id, Status, ApplicationType, Category, BenefitAssignmentId FROM IndividualApplication WHERE Id = :event.RecordId__c];       
            for (IndividualApplication ia: recordsToUpdate) {
                BenefitAssignment baRecord = [SELECT Id, RecertificationStatus FROM BenefitAssignment WHERE Id = :ia.BenefitAssignmentId];
                baRecord.RecertificationStatus = 'InProgress';
                update baRecord;
            }
            }
        }
    }
    ```
4. Save your changes.

## Subscribe to the Platform Event by Using an Apex Trigger

1. From Setup, in the Quick Find box, enter Platform, and then select **Platform Events**.
2. Click **BMRecertEvent**.
3. In the Triggers list, click **New**.
4. Paste this class definition into the text box.
    
    ```
    trigger BMRecertEventTrigger on BMRecertEvent__e (after insert) {
        SubscribeBMRecertEvent.handleEvent(Trigger.new);
    }
    ```
5. Save your changes.