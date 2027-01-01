---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2beaac6776bdf517f710bc55e9829e57c967a11ad93314eff0a498c8c842121d
title: Prevent Accidental Deletion of Closed-Won Opportunities Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_example_prevent_opp_deletion.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_prevent_opp_deletion.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 224e7443abe8f067592faaac2dfaee76d101cdf366a4273aba3a7047016a4db0
description: This example creates a before-delete flow that blocks deletion of closed-won opportunities. It blocks deletions from the Salesforce app, Data Loader, or the API.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Prevent Accidental Deletion of Closed-Won Opportunities Example

This example creates a before-delete flow that blocks deletion of closed-won opportunities. It blocks deletions from the Salesforce app, Data Loader, or the API.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d37389e61">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="" id="automate_flow_build_example_prevent_opp_deletion__d2571e746">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d37389e61 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d37389e61 ">Manage Flow</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

Closed-won opportunities are booked revenue, but nothing stops someone from deleting them. A user deletes the wrong record from a list view, or a Data Loader file includes the wrong record IDs, and closed deals disappear along with the records you meant to remove.

This flow runs each time someone deletes an opportunity. It checks the opportunity's stage. If the stage is Closed Won, the flow stops the deletion and shows an error message that explains why. Otherwise, the deletion goes through. Because the flow runs on the record itself, it protects closed-won opportunities no matter where the deletion comes from: a record page, a list view, Data Loader, or an API call.

A before-save flow can stop Salesforce from saving unwanted data. A before-delete flow can stop Salesforce from deleting records that meet your criteria. For an example of a before-save flow, see [Create a Before-Save Flow for Better Data Quality](https://help.salesforce.com/s/articleView?id=platform.automate_flow_get_started_example_proj_course_mgmt_before_save_new_course_attendee.htm&release=264.0.0&type=5 "Create a before-save record-triggered flow that validates data quality and enforces business rules before course attendee records are created. No matter how a course attendee is created, this flow prevents duplicate enrollments, validates course capacity, and ensures data integrity by blocking invalid records and setting appropriate statuses based on business logic.").

Use this pattern on other standard or custom objects. Swap in your object and a field that marks the records you want to protect from deletion, such as a status, a stage, or a checkbox that locks the record.

Users see this flow's error message only when they get as far as deleting the record. A user who doesn't have Delete permissions for Opportunity records, or who doesn't have access to the record through sharing, gets a permissions error instead.

For details about error output from Data Loader or the API and how bulk deletes behave, see [Considerations for Preventing Closed-Won Opportunity Deletion](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_prevent_opp_deletion_considerations.htm&release=264.0.0&type=5 "Before deleting multiple opportunities through the Data Loader or the API, choose a batch mode. If the flow blocks a closed-won record, partial-success mode deletes the other records. All-or-none mode rolls back the batch.").

- **[Considerations for Preventing Closed-Won Opportunity Deletion](https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_prevent_opp_deletion_considerations.htm&release=264.0.0&type=5)**  
    Before deleting multiple opportunities through the Data Loader or the API, choose a batch mode. If the flow blocks a closed-won record, partial-success mode deletes the other records. All-or-none mode rolls back the batch.

## Create the Flow

Create a record-triggered flow that runs before someone deletes an opportunity and blocks the deletion when the opportunity's stage is Closed Won.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create a record-triggered flow.
    
    - From the Automation app, click **New** | **Triggered Automations** | **Record-Triggered Flow**.
    - From Setup, click **New Flow** | **Triggered Automations** | **Record-Triggered Flow**
    
    The new record-triggered flow opens in Flow Builder.
3. Configure the Start element.
    1. For Object, select **Opportunity**.
    2. For Trigger the Flow When, select **A record is deleted**.
        
        The flow runs before Salesforce deletes the opportunity, so it can stop the deletion.
4. Check whether the opportunity's stage is Closed Won with a Decision element.
    1. Click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Decision**.
        
        The Decision panel opens.
    2. For Label, enter Is the Opportunity Closed Won?.
        
        The API name auto-fills.
    3. For Description, enter Checks whether the triggering opportunity has a stage of Closed Won.
    4. For Outcome Label, enter Closed Won.
    5. For Outcome API Name, replace the value that Flow Builder fills in with IsClosedWon.
    6. For Resource, select **Triggering Opportunity > Stage**.
        
        Select **Triggering Opportunity** first, and then find **Stage** in its list of fields. If you search for Stage before you open Triggering Opportunity, no results appear.
    7. For Operator, select **Equals**.
    8. For Value, select **Closed Won**.
        
        If your org uses a different stage name for won deals, select that stage instead.
    9. Under Outcome Order, select **Default Outcome**.
    10. For Label, enter Not Closed Won.
        
        When the opportunity's stage isn't Closed Won, the flow ends and the deletion goes through.
5. Block the deletion with a Custom Error element.
    1. In the Closed Won path, click ![Plus icon used to add an element or action.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and select **Custom Error**.
        
        The Custom Error Message panel opens.
    2. For Label, enter Block Closed Won Deletion.
        
        The API name auto-fills.
    3. For Description, enter Shows an error message and stops the deletion of the closed-won opportunity.
    4. For Where to Show the Error Message, keep the default, **In a window on a record page**.
        
        An inline error on a field doesn't fit here because the user is deleting the whole record, not editing a field.
    5. For Error Message, enter You can't delete this record because it's a closed-won opportunity. Contact your admin or change the stage first.
        
        The error message can have up to 255 characters.
6. Save the record-triggered flow.
    
    1. Save the flow to open the details dialog.
    2. For Flow Label, enter Prevent Closed Won Opportunity Deletion.
        
        The Flow API Name auto-fills.
    3. For Description, enter Runs before someone deletes an opportunity and blocks the deletion if the opportunity's stage is Closed Won.
    4. Save the flow.
    
    ![The finished canvas shows an Opportunity Start element with the "A record is deleted" trigger. The Is the Opportunity Closed Won? Decision element sends its Closed Won outcome to a Custom Error element.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/automate_flow_build_example_prevent_opp_deletion/flow_canvas_prevent_closed_won_deletion.png)
7. Test the flow on real records.
    
    Flow Builder doesn't support tests for flows that run before Salesforce deletes a record, so the View Tests button doesn't appear. After you activate the flow, delete an opportunity in the Closed Won stage and one in another stage to verify the behavior. The flow blocks the first deletion and allows the second.
8. Activate the flow.

When someone tries to delete a closed-won opportunity, the flow stops the deletion and shows the error message. When the opportunity is in any other stage, the deletion goes through.

To stop protecting closed-won opportunities, open the flow in Flow Builder and deactivate the flow.