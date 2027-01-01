---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9f65bc18ef81d6a4ccc7cf599db3a3a5e0dc850d882598e1fb1f7ca89b5f74e
title: Create a Flow to Delete Closed Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/task_batch_case_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.task_batch_case_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6d2feacfb221d8c2edd9851eef8f169b638eb84ae3e03f5e913bf87efbe4a4c
description: Create a business flow to automatically delete cases. All closed cases get deleted, except for medium and high priority cases that were escalated.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# Create a Flow to Delete Closed Cases

Create a business flow to automatically delete cases. All closed cases get deleted, except for medium and high priority cases that were escalated.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.concept_batch_management_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Batch Management. Then learn about how your product handles permissions and how to assign them.">View supported editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2784e58">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2784e58 ">To create a business flow:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2784e58 ">Manage Flows system permission</td>

          </tr>
        </tbody>
      </table>

1. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/batch_management/images/setup_icon.png), and select **Setup**.
2. In the Quick Find box, search and select **Flow**.
3. Click **New Flow**.
4. Select **Autolaunched Flow (No Trigger)**, and click **Next**.
5. Drag the **Get Records** action onto the canvas, and provide the following details:
    
    - Label: Get all case records
    - Object: Case
    - Condition Requirements: All Conditions Are Met
        - Field: Id
        - Operator: Equals
        - Value: Create a Variable type resource, and select the data type as Text. Name the variable as RecordID, and make it available as an input outside the flow.
            
            ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/images/icon_note.png)
            
            Note This input variable helps the batch job identify each unique record that it must process.
6. Click **Done** | **Done**.
7. Connect the Start element with the Get Records element.
8. Drag the **Decision** action onto the canvas, and complete the following steps:
    1. Define the decision for the low priority cases:
        
        - Label: Low Priority
        - When to Execute Outcome: All Conditions Are Met
        - Condition Requirements:
            - Resource: {!Get\_all\_case\_records.Priority}
            - Operator: Equals
            - Value: Low
    2. Click ![Add button](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-batch_management-264-0-0-production-enus/4cbde8bb-b8f1-4bf0-9d7a-6bdc551a9161/batch_management/images/flow_plus.png).
    3. Define the decision for the medium and high priority cases:
        
        - Label: High or Medium Priority
        - When to Execute Outcome: All Conditions Are Met
        - Condition Requirements:
            - Condition 1:
                - Resource: {!Get\_all\_case\_records.Priority}
                - Operator: Does Not Equal
                - Value: Low
            - Condition 2:
                - Resource: {!Get\_all\_case\_records.IsEscalated}
                - Operator: Equals
                - Value: False
9. Click **Done**.
10. Connect the Get Records element with the Decision element.
11. Drag the **Delete Records** action onto the canvas, and provide the following details:
    
    - Label: Delete Low Priority Cases
    - How to Find Records to Delete: Use the IDs stored in a record variable or record collection variable.
    - Record or Record Collection: {!Get\_all\_case\_records}
12. Click **Done**.
13. Drag another **Delete Records** action onto the canvas, and provide the following details:
    
    - Label: Delete Medium or High Not Escalated Cases
    - How to Find Records to Delete: Use the IDs stored in a record variable or record collection variable.
    - Record or Record Collection: {!Get\_all\_case\_records}
14. Click **Done**.
15. Connect the two Delete elements with the Decision element.
16. Click **Save**.
17. Name the flow as Delete Closed Cases, and click **Save**.
18. Activate the flow.

Create a batch job that processes this flow.

#### See Also

- [Flow Builder](https://help.salesforce.com/s/articleView?id=platform.flow.htm&type=5&language=en_US)