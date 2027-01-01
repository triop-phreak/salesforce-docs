---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50a972becb5ad288933234d3dce84ab6b9980187c00c68bff4ba990333f6eb7e
title: Set Up Tabs and Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_set_up_tabs_components.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_set_up_tabs_components.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d519190ff1ffaf9b31766542f2b1dc160b983c0b31cf16a968ee276b2682d1d9
description: Configure the Visit page layout by organizing custom components into specific tabs, separating details from activities. This setup manages multi-object record views, related activities, surveys, expenses, and ratings.
products:
  - Life Sciences
release: "264"
---
# Set Up Tabs and Components

Configure the Visit page layout by organizing custom components into specific tabs, separating details from activities. This setup manages multi-object record views, related activities, surveys, expenses, and ratings.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d150106e36">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d150106e36 ">To manage visit settings:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d150106e36 ">Life Sciences Commercial Admin permission set</td>

        </tr>
      </tbody>
    </table>

Use the Lightning App Builder to organize the page structure into tabs:

- Details
- Related
- Surveys
- Expenses
- Ratings

## Details

Place the **Multi-Object Record View** custom component here.

- - This tab shows fields from both the Visit page layout (Information section) and Provider Visit page layout (Provider Visit Information section) in a single view.\\
    - To prevent duplicate headers, edit the Provider Visit page layout, open the "Provider Visit Information" section properties, and deselect **Display Section Header On Detail Page**.
    - Add Related List — Single components for lists editable in the Visit Engagement page (Content, Products, Samples).
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Remove the New button from these related lists in the Visit Page Layout to make sure that users create records via the Visit Engagement page.
    - **Attendees:** Use the **Related List — Life Sciences** custom component to replace the standard "Child Visits" list. Configure parameters:
        
        - **Object API Name:** `Visit`
        - **Field Set API Name:** `lsc4ce__RelatedList`
        - **Label API Name:** `{!$Label.lsc4ce__Attendees}`
        - **Icon:** Select a standard icon, for example standard:people.
        - **Where Clause:** `ParentVisitId = '{recordId}'`
        
        This component shows each attendee's name and account. To edit a child visit, reps use the **Attendee Visit** quick action in the Attendees section.

## Related

Place standard related lists, such as Files and Inquiry, and the Visitors list in this tab.

- - Visit Call Recordings: To use the Remote Engagement recordings feature, add the **Video Call Recording List** custom component to show recording details.
    - Assessment Tasks (key account manager only): With the **Related List - Life Sciences** component, key account managers can view and update tasks linked to the account's Action Plan directly from the visit context. Configure the following parameters:
        - **Object API Name:** `AssessmentTask`
        - **Field Set API Name:** `lsc4ce__AssessmentTaskListView`
        - **Label API Name:** Enter a label, for example Assessment Tasks.
        - **Icon:** Select a standard icon, such as standard:task or standard:people.
        - **Action Handler API Name:**`AssessmentTaskActionsHandler`
        - **Where Clause:** `AssignedToId = '{userId}' AND Status != 'Completed' AND ReferenceRecord.Type IN ('ActionPlan') AND PartyReferenceRecordId IN (SELECT AccountId FROM Visit WHERE Id = '{recordId}')`
        - **Show record count:** Checked

## Surveys

Create a custom tab labeled `{!$Label.lsc4ce__Surveys}` and add the **Visit Survey List View** component.

## Expenses

Create a custom tab labeled `{!$Label.lsc4ce__Expenses}` and add the **ExpensesListView** component.

## Ratings

Create a custom tab labeled `{!$Label.lsc4ce__ratings}` and add the **Ratings** component.