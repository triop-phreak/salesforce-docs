---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa9523efcd964f1641c49c4f57ce67bb0e7c27958af43ce78f1922919e76e75d
title: Integration with Surveys
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_event_management_integration_with_surveys.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_event_management_integration_with_surveys.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 529b3be005db54e3eb2433b3e65b4c37793a13d7165265d733a175413574c6e4
description: Integrate surveys into the events workflow so that users can collect structured feedback and compliance information at the right point in the event lifecycle.
products:
  - Life Sciences
release: "264"
---
# Integration with Surveys

Integrate surveys into the events workflow so that users can collect structured feedback and compliance information at the right point in the event lifecycle.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d255133e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d255133e68 ">To create and edit surveys:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d255133e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Surveys can be shared through territory-based association or by direct association with the event.

In the territory-based association, the survey is shared via Engagement Context records.

In the direct sharing, the survey invitation containing the subject is used to directly populate the event ID with which the survey is associated.

For territory-based surveys, make sure you set up territories and assign users to the territory. For more info, see [Set Up Sales Territories for Life Sciences Cloud](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_get_org_ready.htm&release=264.0.0&type=5 "Complete tasks before you install the Life Sciences Cloud for Customer Engagement managed package in your org. The package installation process fails when you don’t complete these prerequisite tasks.") in Get Your Org Ready for the Customer Engagement Managed Package.

For the survey to be visible in the component, the managed event should be in the same state as configured in the workflow path, and the current user should be an organizer or coorganizer of the managed event. For territory-based sharing, make sure the territory switcher is the same as the territory associated with the survey subject.

## Create Managed Event Surveys

Create surveys for managed events and configure them for direct or territory-based sharing.

1. Create a survey for direct sharing.
    1. From the App Launcher, find and select **Surveys**.
    2. Click **New**.
    3. On the View page, in the New survey modal, add the survey name.
    4. Select **Offline Mobile Survey**.
    5. Click **Continue**.
    6. Add a page, and fill out the survey questions as needed.
    7. Save your changes.
    8. Add a survey name, such as, Event Feedback.
    9. Activate your survey.
2. From the related list of the survey you created, click Survey Invitation, and copy the ID.
3. Create the survey subject with the survey invitation ID as the parent invitation ID and the managed event ID as the subject.
    1. From the Developer Console, run an Apex script to create a survey subject record. Use this script as a reference, and replace the ID values below with your own record IDs before running the script.
        
        ```java
        
        SurveySubject s = new SurveySubject();
        s.ParentId = '0KiEU000000K3L70AK'; // SurveyInvitationId
        s.SubjectId = '1POEU000000uMAy4AM'; // Mng Event Id
        s.Name = 'surveySubject';
        insert s;
        ```
4. To share a survey with a territory, create a survey engagement context with the survey invitation ID as the parent invitation ID and the territory ID as the subject.
    1. Run an Apex script to create a survey engagement context record. Use this script as a reference, and replace the ID values below with your own record IDs before running the script.
        
        ```java
        
        SurveyEngagementContext s = new SurveyEngagementContext();
        s.ContextType = 'MngEvent';
        s.SurveyInvitationId = '0KiEU000000Cyej0AC'; //survey invitation id from step3
        s.Name = 'SurveyEngagementTerritory';
        insert s;
        ```

#### See Also

- [Post-Event Tasks](https://help.salesforce.com/s/articleView?id=ind.lsc_manage_events_post_event_tasks.htm&release=264.0.0&type=5 "After the event has concluded, it’s time to complete the close-out tasks. Record the actual expenses incurred during the event, and allocate the expenses to the participants. Enter the details of the attendees who don’t have an existing record in the system. Finally, launch a survey to provide your feedback for the event.")