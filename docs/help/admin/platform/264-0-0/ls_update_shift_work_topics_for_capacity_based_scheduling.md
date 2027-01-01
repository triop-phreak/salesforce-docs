---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5a11b9e5b84c3c13c42d554b8720687f7be7e136cb926b27e7e82a78c49fe16b
title: Update Your Shift Work Topics for Capacity-Based Scheduling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_update_shift_work_topics_for_capacity_based_scheduling.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_update_shift_work_topics_for_capacity_based_scheduling.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4866505dcc7aeeceb9d46129cf396ffbd1fe896c19a163d91c14b9ce5085ccc0
description: Prepare your org for capacity-based scheduling by updating the shift work topics.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# Update Your Shift Work Topics for Capacity-Based Scheduling

Prepare your org for capacity-based scheduling by updating the shift work topics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d6420e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d6420e66 ">Run the script:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d6420e66 ">
              <p>API Enabled</p>
              <p>AND</p>
              <p>View All Data</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Author Apex</p>
            </td>

          </tr>
        </tbody>
      </table>

Check your org for any shift work topics that have All Topics Supported check box enabled with these scripts. For such shift work topics, the script deletes them and then creates individual shift work topics for all the work types or work type groups.

1. Depending on the Scheduler for Health Cloud setting in your org, copy one of these scripts.
    - Disabled
        
        ```
        global class BatchProcessShiftWorkTerritory implements Database.Batchable<SObject> {
          global Database.QueryLocator start(Database.BatchableContext BC) {
            return Database.getQueryLocator(
              [SELECT Id FROM Shift ]
            );
          }
        
          global void execute(Database.BatchableContext BC, List<SObject> scope) {
            List<String> shiftIds = new List<String>();
        
            for (Shift shift : (List<Shift>) scope) {
              shiftIds.add(shift.Id);
            }
        
            List<ShiftWorkTopic> shiftWorkTopicsWithAllTopicsSupported = [
              SELECT Id, ShiftId, WorkTypeGroupId
              FROM ShiftWorkTopic
              WHERE AreAllTopicsSupported = TRUE AND ShiftId IN :shiftIds
            ];
        
            List<ShiftWorkTopic> shiftWorkTopicsWithAllTopicsNotSupported = [
              SELECT WorkTypeGroupId, ShiftId
              FROM ShiftWorkTopic
              WHERE AreAllTopicsSupported = FALSE AND ShiftId IN :shiftIds
            ];
        
            List<ShiftWorkTopic> newShiftWorkTopics = new List<ShiftWorkTopic>();
        
            List<WorkTypeGroup> allWorkTypeGroups = [
              SELECT Id
              FROM WorkTypeGroup
            ];
        
            Set<Set<String>> allCombinationsOfWorkTypeGroupAndShift = new Set<Set<String>>();
        
            for (ShiftWorkTopic swt : shiftWorkTopicsWithAllTopicsNotSupported) {
              allCombinationsOfWorkTypeGroupAndShift.add(
                new Set<String>{ swt.WorkTypeGroupId, swt.ShiftId }
              );
            }
        
            // Loop through enabled ShiftWorkTopics and all WorkTypeGroups
              for (
                ShiftWorkTopic enabledTopic : shiftWorkTopicsWithAllTopicsSupported
              ) {
                for (WorkTypeGroup workTypeGroup : allWorkTypeGroups) {
                  if (
                    !allCombinationsOfWorkTypeGroupAndShift.contains(
                      new Set<String>{ workTypeGroup.Id, enabledTopic.ShiftId }
                    )
                  ) {
                    newShiftWorkTopics.add(
                      new ShiftWorkTopic(
                        WorkTypeGroupId = workTypeGroup.Id,
                        ShiftId = enabledTopic.ShiftId
                      )
                    );
                  } 
                }
              }
            
        
            // Insert the new ShiftWorkTopic records
            insert newShiftWorkTopics;
        
            // Delete the enabled ShiftWorkTopics
            delete shiftWorkTopicsWithAllTopicsSupported;
          }
        
          global void finish(Database.BatchableContext BC) {
            // Send notification or log the completion
            System.debug('Batch job completed successfully.');
          }
        }
        ```
    - Enabled
        
        ```
        global class BatchProcessShiftWorkTerritory implements Database.Batchable<SObject> {
          global Database.QueryLocator start(Database.BatchableContext BC) {
            return Database.getQueryLocator(
              [SELECT Id FROM Shift ]
            );
          }
        
          global void execute(Database.BatchableContext BC, List<SObject> scope) {
            List<String> shiftIds = new List<String>();
         
            for (Shift shift : (List<Shift>) scope) {
              shiftIds.add(shift.Id);
            }
        
            List<ShiftWorkTopic> shiftWorkTopicsWithAllTopicsSupported = [
              SELECT Id, ShiftId, WorkTypeId
              FROM ShiftWorkTopic
              WHERE AreAllTopicsSupported = TRUE AND ShiftId IN :shiftIds
            ];
        
            List<ShiftWorkTopic> shiftWorkTopicsWithAllTopicsNotSupported = [
              SELECT WorkTypeId, ShiftId
              FROM ShiftWorkTopic
              WHERE AreAllTopicsSupported = FALSE AND ShiftId IN :shiftIds
            ];
        
            List<ShiftWorkTopic> newShiftWorkTopics = new List<ShiftWorkTopic>();
        
            List<WorkType> allWorkTypes = [
              SELECT Id
              FROM WorkType
            ];
        
            Set<Set<String>> allCombinationsOfWorkTypeAndShift = new Set<Set<String>>();
        
            for (ShiftWorkTopic swt : shiftWorkTopicsWithAllTopicsNotSupported) {
              allCombinationsOfWorkTypeAndShift.add(
                new Set<String>{ swt.WorkTypeId, swt.ShiftId }
              );
            }
        
            // Loop through enabled ShiftWorkTopics and all WorkTypes
              for (
                ShiftWorkTopic enabledTopic : shiftWorkTopicsWithAllTopicsSupported
              ) {
        
                for (WorkType workType : allWorkTypes) {
                  if (
                    !allCombinationsOfWorkTypeAndShift.contains(
                      new Set<String>{ workType.Id, enabledTopic.ShiftId }
                    )
                  ) {
                    newShiftWorkTopics.add(
                      new ShiftWorkTopic(
                        WorkTypeId = workType.Id,
                        ShiftId = enabledTopic.ShiftId
                      )
                    );
                  } 
                }
              }
        
            insert newShiftWorkTopics;
            
            delete shiftWorkTopicsWithAllTopicsSupported;
          }
        
          global void finish(Database.BatchableContext BC) {
            // Send notification or log the completion
            System.debug('Batch job completed successfully.');
          }
        }
        ```
2. Create an Apex Class called BatchProcessShiftWorkTerritory to trigger approval workflows. See [Define Apex Classes](https://help.salesforce.com/s/articleView?id=platform.code_define_package.htm&type=5&language=en_US).
3. From Setup, select **Developer Console**.
4. In the Developer Console, click **Debug**, then click **Open Execute Anonymous Window**.
5. **Execute** this code.
    
    ```
    BatchProcessShiftWorkTerritory batchJob = new BatchProcessShiftWorkTerritory(); 
    Integer batchSize = 100; 
    Database.executeBatch(batchJob, batchSize);
    ```
6. To view the progress of the script, in Setup, find and select **Apex Jobs**.