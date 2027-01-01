---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 564e5d41c8c22d9ed73f7ecf68ab5982cb7a6f8a5bbf0842d644778a751b4d31
title: Add and Edit Milestones on Vehicle
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/auto_milestones_user_vehicle.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.auto_milestones_user_vehicle.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6e2add60a531e96c866e4c138745d6e85feab97bcd503e56f390fc07f34d5018
description: View and update asset-specific milestones on the Events and Milestones component on a Vehicle record. You can sort the milestones by time, filter milestones by time range, and create milestones without losing the context of the vehicle.
products:
  - Automotive
release: "264"
---
# Add and Edit Milestones on Vehicle

View and update asset-specific milestones on the Events and Milestones component on a Vehicle record. You can sort the milestones by time, filter milestones by time range, and create milestones without losing the context of the vehicle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d89239e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d89239e63 ">To create asset milestones:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d89239e63 ">Automotive Foundation User permission set</td>

          </tr>
        </tbody>
      </table>

Make sure your admin has added the Events and Milestones component to the Vehicle record page layout that’s assigned to your user profile.

1. Open a Vehicle record.
2. Click **New** on the Milestones component.
    
    Or, if you already have a milestone of a specific type on the component, click the icon and select ![Add a milestone](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_plus_icon.png).
3. If you’re creating a milestone from the Vehicle page, the Vehicle and Asset fields are auto-populated.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/images/icon_note.png)
    
    Note You can create milestones for all assets such as spare parts, or accessories. For example, you can create a milestone to record an order that’s received for a windshield that is an asset in your system.
4. Enter a milestone name such as 10,000 miles completed.
5. Enter a description.
6. Select a date when the milestone occurred.
    
    This date can be in the past, a current date, or in the future.
7. Select a value for Milestone Type.
8. Select a stage such as Active, Tentative, or Expired.
    
    An active milestone is displayed in blue on the Events and Milestones component.
    
    An expired milestone is displayed in gray on the Events and Milestones component, and the record changes to read-only.
    
    A tentative milestone is displayed in gray on the Events and Milestones component but you can still view and edit the record.
9. Add a comment explaining the reason for selecting a specific stage. For example, add comments on why you set a milestone as expired.
10. Select a date when the milestone expired.
11. Select a location where the milestone occurred. For example, select the dealership where the vehicle was sold to the customer.
12. If you’re importing data from an external source system, specify the source system name and the identifier of this record in the source system.
13. Select Usage Type as **Automotive**.
14. Save your changes.

You can change the status of a milestone record at any point to mark it as expired. For example, a car was sold to a specific customer on June 2019 and you created an active milestone. On August 2021, the car is resold to another customer, which is another milestone record. You can set the status of the first milestone as Expired because it’s no longer valid. For milestones that you expect in the future, mark the status as Tentative. For example, you can create a milestone to record the delivery of a car to the customer from a dealer location and set a future milestone date. You can set the status of the milestone as Tentative because there can be unforeseen changes in the delivery schedule.![New Asset Milestone window.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-automotive-264-0-0-production-enus/8ec87d88-9ad4-4c7b-b774-b3273d92ec5f/automotive/images/auto_vehicles_milestones.png)

#### See Also

- [_Salesforce Help_:Configure Events and Milestones for Automotive Cloud](https://help.salesforce.com/s/articleView?id=ind.auto_set_up_events_milestones.htm&release=264.0.0&type=5 "The Events and Milestones component shows information about financial account milestones, asset milestones, life events, or business milestones for a Financial Account, Vehicle, Contact, or Account record respectively. Use the captured information to initiate follow-up actions, business processes, and reports.")