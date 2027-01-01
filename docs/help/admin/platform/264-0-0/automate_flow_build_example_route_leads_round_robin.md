---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f5ea7508a10eb83175dd13715afe47e1b06444282c1cbeb6d8bbbf6b40d4c63a
title: Route Leads to the Rep Who Has Waited Longest for a Lead Flow Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/automate_flow_build_example_route_leads_round_robin.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.automate_flow_build_example_route_leads_round_robin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 214a7d6aaca2485e5b442db69fb32122a6a7c4b4ee642eba82c48079ce8eb3f1
description: Assign each new lead to the rep in the lead's region who has waited longest for a lead. Create the fields that the flow uses, and then build the record-triggered flow.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Route Leads to the Rep Who Has Waited Longest for a Lead Flow Example

Assign each new lead to the rep in the lead's region who has waited longest for a lead. Create the fields that the flow uses, and then build the record-triggered flow.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=platform.flow_ref_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions and user interfaces that support Flow Builder. Some Flow Builder features integrate with other Salesforce products that require additional licenses.">View supported editions.</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d167415e57">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167415e57 ">To open, edit, create, activate, or
              deactivate a flow using all flow types, elements, and features available in Flow
              Builder, including AI:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167415e57 ">Manage Flow</td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d167415e87">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167415e87 ">To create and edit custom objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167415e87 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note You don't need to be an admin to have the Manage Flow permission. Ask your admin to add it to your profile or permission set.

Your new leads sit in a shared queue until a manager hands them out manually. Some reps have more leads than they can handle while others wait for work, and leads go cold before anyone calls them.

This flow assigns every new lead the moment that the lead is created. It looks at the lead's region and finds the active users in that region. The flow sorts them by when each one last received a lead. The flow assigns the lead to the user who has waited longest, and records the time the lead was assigned. The next lead in that region goes to someone else, so leads rotate evenly through the team.

To build this example, you first add the fields that the flow uses to match leads to reps and to track when each rep last received a lead. Then, you build the flow.

## Create the Region and Last Lead Assigned Fields

Add the fields that the flow uses to match leads to reps and to track when each rep last received a lead.

1. From Setup, in the Object Manager, click **User**.
2. If you don't have a Region field on the User object, create one.
    1. Click **Fields & Relationships**, and then click **New**.
    2. Select **Picklist**, and then click **Next**.
    3. For Field Label, enter Region.
    4. For Values, select **Enter values, with each value separated by a new line**.
    5. Enter these values, one per line: North, South, East, and West.
    6. Click **Next** until you reach the last page, and then click **Save & New**.
3. Create the Last Lead Assigned field.
    1. Select **Date/Time**, and then click **Next**.
    2. For Field Label, enter Last Lead Assigned.
    3. Click **Next** until you reach the last page, and then click **Save**.
4. If you don't have a Region field on the Lead object, create one.
    1. From Setup, in the Object Manager, click **Lead**.
    2. Click **Fields & Relationships**, and then click **New**.
    3. Select **Picklist**, and then click **Next**.
    4. For Field Label, enter Region.
    5. For Values, select **Enter values, with each value separated by a new line**.
    6. Enter the same values that you used on the User object: North, South, East, and West.
    7. Click **Next** until you reach the last page, and then click **Save**.

## Create the Flow

Build the record-triggered flow that finds the rep in the lead's region who has waited longest and assigns the lead.

This flow runs each time someone creates a lead. It finds the active reps in the lead's region, sorts them so the rep who has waited longest comes first, and makes that rep the lead's owner. Then it records the time that the rep received the lead, so the rep moves to the back of the line.

1. Open the Flows list view.
    
    - From the Automation app, select the **Flows** tab.
    - From the **Flows** tab in any Lightning app, click the actions menu and select **Open Flow**.
    - From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
    
    Note that the Automation app and Flows tab options don't require Setup access.
2. Create a record-triggered flow.
    
    - From the Automation app, click **New** | **Triggered Automations** | **Record-Triggered Flow**.
    - From Setup, click **New Flow** | **Triggered Automations** | **Record-Triggered Flow**
    
    The new record-triggered flow opens in Flow Builder.
3. Configure the Start element so the flow runs when someone creates a lead.
    
    The Start element sets the object and the conditions that trigger the flow. The flow runs only for new leads that have a region.
    
    1. For Object, select **Lead**.
    2. For Trigger the Flow When, select **A record is created**.
    3. In the Set Entry Conditions section, for Condition Requirements, select **All Conditions Are Met (AND)**.
    4. For Field, select **Region**. For Operator, select **Is Null**, and for Value, select **False**.
        
        This condition skips leads that don't have a region, because the flow can't match them to a rep.
    5. For Optimize the Flow for, select **Actions and Related Records**.
4. Add a Get Records element that finds the reps in the lead's region.
    
    This step builds a collection of every active user whose region matches the new lead's region.
    
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Get Records**.
    2. For Label, enter Get Reps in Lead Region and let the API name autofill.
    3. For Description, enter Finds the active reps whose region matches the new lead's region.
    4. For Object, select **User**.
    5. In the Filter User Records section, for Condition Requirements, select **All Conditions Are Met (AND)**.
    6. For Field, select **Region**. For Operator, select **Equals**, and for Value, select **Triggering Lead > Region**.
    7. Add a second condition by clicking **\+ Add Condition**. For Field, select **Active**. For Operator, select **Equals**, and for Value, select **True**.
        
        This condition excludes inactive users.
    8. For How Many Records to Store, select **All records**.
    9. For How to Store Record Data, select **Choose fields and assign variables (advanced)**.
        
        Select this option because the element that sorts the records requires a manually created record collection variable instead of the Get Records automatic record collection variable.
    10. In the Select Variable to Store User Records, in the Record Collection text box, click **Search record collections..."**.
    11. Click **\+ New Resource**.
    12. For Resource Type, select **Variable**.
    13. For API Name, enter RepsToSort.
    14. For Description, enter Stores the user records for the reps to sort.
    15. For Data Type, select **Record**.
    16. Select **Allow multiple values (collection)**.
    17. For Object, select **User**.
    18. Click **Done**.
        
        ![Manually created record collection variable.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/example_route_leads_collection_variable.png)
    
    In the Select User Fields to Store in Variable section, the ID is automatically added and read-only. The flow needs the rep's ID to assign the lead and to update the rep's user record.
    
    1. After the field set to ID, in the next Field, find and select **Region\_\_c**.
    2. In the next Field, find and select **Last\_Lead\_Assigned\_\_c**.
        
        The Collection Sort element sorts the reps by this field. If you don't store it, the sort has no values to use.
    
    ![Get Records element configured to match the previous steps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/example_route_leads_get_records.png)
5. Add a Collection Sort element that puts the rep who has waited longest first.
    
    This step reorders the collection of reps by the time each one last received a lead, and keeps only the first rep.
    
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Collection Sort**.
    2. For Label, enter Sort Reps by Last Lead Assigned and let the API name autofill.
    3. For Description, enter Sorts the reps so the one who has waited longest for a lead comes first.
    4. For Collection Variable, select **RepsToSort**.
    5. In the Sort Options section, for Sort By, select **Last Lead Assigned**. For Sort Order, select **Ascending**.
    6. Select **Put empty string and null values first**.
        
        Reps who haven't received a lead yet have a blank Last Lead Assigned value. This option puts them ahead of reps with a date.
    7. For How Many Items to Keep After Sorting, select **Set the maximum number of items**, and then enter 1.
        
        The collection now holds only the rep who has waited longest.
    
    ![Collection Sort element configured using the steps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/example_route_leads_collection_sort.png)
6. Add a Loop element that goes through the sorted reps.
    
    The Update Records elements can't use a record collection to set a single value. The loop gets the one rep who remains in the collection and puts that rep in a Current Item from Loop variable. The loop runs one time, because the collection holds only one rep.
    
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Loop**.
    2. For Label, enter Process Selected Rep and let the API name autofill.
    3. For Description, enter Gets the one rep who has waited longest so the flow can use that rep's values.
    4. For Collection Variable, select **RepsToSort**.
    5. For Direction, select **First item to last item**.
    
    ![Loop element configured using steps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/example_route_leads_loop.png)
7. Add an Assignment element on the loop's For Each path that saves the rep in a record variable.
    
    This step copies the rep from Current Item from Loop into a single User record variable. The elements after the loop use that variable to get the rep's values.
    
    1. On the For Each path of the loop, click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Assignment**.
    2. For Label, enter Save Rep to Variable and let the API name autofill.
    3. For Description, enter Copies the current rep into a record variable that the flow uses after the loop.
    4. For Variable, click **\+ New Resource**.
    5. For Resource Type, select **Variable**.
    6. For API Name, enter RepToAssign.
    7. For Description, enter Stores the one rep who receives the lead.
    8. For Data Type, select **Record**. Don't select **Allow multiple values (collection)**.
    9. For Object, select **User**.
    10. Click **Done**.
        
        ![Record variable configured using steps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/example_route_leads_record_variable.png)
    11. For Operator, select **Equals**, and for Value, select **Current Item from Loop > Entire Resource**.
        
        ![Assignment element configured using the steps](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/example_route_leads_assign.png)
8. Add an Update Records element that makes that rep the lead's owner.
    
    This step changes the Owner ID on the new lead to the rep in the RepToAssign variable. Connect it to the After Last Item path of the loop.
    
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Update Records**.
    2. For Label, enter Assign Lead to Rep and let the API name autofill.
    3. For Description, enter Makes the first rep in the sorted collection the owner of the new lead.
    4. For How to Find Records to Update and Set Their Values, select **Use the lead record that triggered the flow**.
    5. In the Set Field Values for the Lead Record section, for Field, select **Owner ID**.
    6. For Value, select **RepToAssign > User ID**.
    
    ![Update Records element that assigns the lead to an owner](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/example_route_leads_update_records_assign.png)
9. Add an Update Records element that records when the rep received the lead.
    
    This step moves the rep to the back of the line for the next lead.
    
    1. Click ![Add element plus icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/flow/flow_builder_add_element_plus.png), and then select **Update Records**.
    2. For Label, enter Save Last Lead Assigned and let the API name autofill.
    3. For Description, enter Saves the current date and time on the rep's user record so the rep moves to the back of the line.
    4. For How to Find Records to Update and Set Their Values, select **Specify conditions to identify records, and set fields individually**.
    5. For Object, select **User**.
    6. In the Filter User Records section, for Field, select **User ID**. For Operator, select **Equals**, and for Value, select **RepToAssign > User ID**.
    7. In the Set Field Values for the User Records section, for Field, select **Last Lead Assigned**. For Value, select **Running Flow Interview > CurrentDateTime**.
    
    ![Update Records element that sets the last assignment date to today](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/example_route_leads_update_records_set_date.png)
10. Save the flow and give it a descriptive name, such as Route New Leads to the Rep Who Waited Longest.
    
    1. For Description, enter Assigns each new lead to the rep in the lead's region who has waited longest for a lead.
    
    ![Full flow with all elements](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/platform_automation/images/example_route_leads_whole_flow.png)
11. Test the flow to make sure that it works as expected. For example, create two leads with a region that matches at least two reps. Confirm that each lead goes to a different rep.
12. Click **Activate**.

When you're ready, update the user records for the reps who receive leads. Set the Region field on each user record. Leave the Last Lead Assigned field blank for every rep. The flow treats a blank value as "hasn't received a lead yet" and sends leads to those reps first.