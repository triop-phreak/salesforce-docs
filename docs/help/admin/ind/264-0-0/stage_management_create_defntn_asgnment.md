---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 143c9032b6345424436c7289914b5253f895c090dadc8f9dcde6d3e7b564b64f
title: Create a Stage Definition Assignment
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/stage_management_create_defntn_asgnment.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.stage_management_create_defntn_asgnment.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91f8093a9ab4d513cbbd23d612cbdda628afddb750cbac6116883a8bb675c19e
description: Use stage definition assignments to dynamically apply different stage journeys to records of the same object and record type. Customize stage progressions based on field values in the record.
products:
  - Manufacturing
release: "264"
---
# Create a Stage Definition Assignment

Use stage definition assignments to dynamically apply different stage journeys to records of the same object and record type. Customize stage progressions based on field values in the record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Automotive Cloud, Education Cloud, Financial Services Cloud, Health Cloud, Insurance Cloud, Life Sciences Cloud, and Manufacturing Cloud. <a href="https://help.salesforce.com/s/articleView?id=ind.stage_management_editions_permissions.htm&amp;language=en_US" target="_blank">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d2119e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2119e67 ">To configure stage management:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d2119e67 ">Stage Management Design User</td>

          </tr>
        </tbody>
      </table>

Before you get started, ensure that you have:

- A stage definition that defines the stages for your process.
- The object and (optional) record type that the stage definition applies to.

1. From Setup, in the Quick Find box, enter Stage Management, then select **Stage Definition Assignments**.
2. Click **New**.
    
    The New Stage Definition Assignment appears.
3. Provide these details:
    
     
    | Field | Description |
    | --- | --- |
    | Name and API Name | Enter the name of the stage definition assignment. The API name is auto-populated from the stage definition assignment name that you enter. If necessary, you can change the API name. |
    | Reference Object | Select the object that the stage definition applies to, such as Case, Incident, or Opportunity. |
    | Reference Object Record Type (optional) | Select a record type if you want this stage definition to apply only to a specific type of record for the object. |
    | Stage Definition | Search for and select the stage definition that you want to assign to the object. |
    | Description (optional) | Enter the details about the purpose or logic of the assignment. |

The selected stage definition applies to all records that match the reference object and, if specified, the record type. You can now add rule criteria to dynamically assign different stage definitions based on field value.