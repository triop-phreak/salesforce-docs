---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 44e980dc74bc47c5a21aef50a8bb196ddfc224b783863cbc573c49146b8dd7d3
title: Create an Inspection Visit in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_user_concept_create_inspections.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_user_concept_create_inspections.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 580bf0b12097d4be5b7a96b11023b1619a94e106b78d8bb488f48b4d85175a76
description: Create visits with associated action plan templates, and assign visits to an inspector.
products:
  - Public Sector
release: "264"
---
# Create an Inspection Visit in Public Sector

Create visits with associated action plan templates, and assign visits to an inspector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d65016e65">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d65016e65 ">To create visits, locations, and action plans for visits:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d65016e65 ">Industries Visit OR Public Sector Access OR Public Sector Field Access</td>

          </tr>
        </tbody>
      </table>

## Create a Location for a Visit

Visits require a location, so first create a location for the site visit.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_tip.png)

Tip Save time by creating a record-triggered flow that automatically creates a location when an account is created or updated. That way, you don’t have to manually create locations, and accounts and locations stay current and in sync.

1. From the App Launcher, find and select **Locations**.
2. Click **New**.
3. Enter a location name.
4. Select the location type.
5. In Visitor Address, search for and select or add the address based on locations or accounts.
6. Save your work.

## Create a Visit

Create visits for inspectors from a related list on the license application or public complaint record page, or from a Visits list view page.

1. In the Inspection Management app, go to the license application record related to the inspection.
2. On the Visits related list, click **New**.
3. For Place, select the location or address for the inspector to visit. If necessary, create a location.
4. Select the visit priority and account.
5. For Parent Visit, select a previous visit related to this visit.
6. For Context, select an application or a complaint.
7. For Visit Type, search for and select an inspection type.
8. Specify the planned start and end times for the visit.
9. Provide any special instructions to the inspector.
10. For **Visitor**, select **People**, and then select the name of the inspector to assign to the visit.
11. On the **Visitors** related list, set **Assignee** to the inspector and select **Primary Resource**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note
    
    Scheduled Inspections shows the visit for an inspector when either of these is true:
    
    - The inspector is selected in **Visitor** on the visit.
    - The inspector is assigned on the **Visitors** related list and **Primary Resource** is selected.
    
    This applies on the desktop and mobile apps.
12. Save your changes.

## Create a Visited Party

Create visited parties to track the contact persons at the account being visited.

1. From the App Launcher, find and select **Visited Parties**.
2. Click **New**.
3. Enter a visited party name.
4. Select the contact for the visited party.
5. Select the associated visit for which you are adding a visited party.
6. If this contact is the main point-of-contact for the visited party, select **Is Primary Contact**.
    
    Each visited party can have only one primary contact per visit.
7. Save your work.

## Relate an Action Plan Template to a Visit

Relate an inspection action plan template to a specific inspection visit.

1. On a visit record page, on the Action Plans component, click **New Plan**.
2. Enter a name.
3. Search for and select the published action plan template that you want to assign to the visit.
4. Click **Next**.
5. Select the tasks that you want to add to the inspection.
6. Save your changes.
    
    Inspection assessment indicator records are created for the inspection.

Now that you've created a visit, add it to an inspector's calendar. For instructions, see [Events and Calendars](https://help.salesforce.com/s/articleView?id=sales.events_and_calendars.htm&type=5&language=en_US). Select the visit record in the Related To field of the event.