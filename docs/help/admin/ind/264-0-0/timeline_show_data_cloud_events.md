---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3103f4a5256ac0715fc5c7e9f1c20578a81eee60279b008b904485e3527165b6
title: Set Up a Timeline to Show Engagement Events from Data Cloud Data Model Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/timeline_show_data_cloud_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.timeline_show_data_cloud_events.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4ff7d1b3beef88a8550a6528d728529702ba4da8bfcb050c9b587aa6c42555d5
description: Configure interactive timelines that show engagement events from a Data Cloud data model object (DMO).
products:
  - Industry Solutions
  - Cross Cloud Packages Solutions
release: "264"
---
# Set Up a Timeline to Show Engagement Events from Data Cloud Data Model Object

Configure interactive timelines that show engagement events from a Data Cloud data model object (DMO).

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions with Industry Service Excellence permission set licenses</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1742e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e64 ">To configure a Timeline:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e64 ">Read and Edit access for objects you’re including on the Timeline</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e64 ">To select a data space:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1742e64 ">Data Spaces add-on license</td>

          </tr>
        </tbody>
      </table>

To view engagement events from Data Cloud DMOs on the timeline, make sure that you set up the timeline and Data Cloud in the same org and that the Data Cloud Events admin setting is turned on.

1. From Setup, in the Quick Find box, enter Timeline, and then select **Timeline**.
2. Turn on **Timeline Configuration**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-timeline-264-0-0-production-enus/88f274a9-f40e-4126-a785-79e05a6fccad/images/icon_note.png)
    
    Note Enabling Timeline is a one-time task. After you enable Timeline in your org, you can’t disable it.
3. Click **New Timeline**.
    1. Enter a name for the timeline.
    2. Enter an API name for the timeline, or accept the name that's automatically generated.
    3. Select an object that serves as the base timeline object or the basis for the timeline.
        
        You can base your timeline on standard or custom Salesforce objects. You can add related objects to the timeline later.
        
        For example, to represent a customer’s account history on a timeline, select **Account** as the timeline object.
    4. Save your changes.
4. On the Global Settings page, turn on Show Age to show how old a record of the base or primary object was when an event occurred, along with the date of the event.
    
    For example, you can see the age of an account based on when it was created. If the base object is Asset, the age of the asset at the time of an event is shown. Otherwise, only the event and the date appear.
5. If you chose to show the age along with the timestamp, choose the field that you want to use for calculating the age.
    
    To show the age of the user, select the **Birthdate** field.
    
    ![Global settings page in timeline configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-timeline-264-0-0-production-enus/88f274a9-f40e-4126-a785-79e05a6fccad/resources-product/images/feature_timeline/timeline_global_settings.png)
6. Click **Next**.
7. On the Timeline Related Objects page, click the Data Model Object Events tab.
8. Click **Add Related Object**.
    
    The Enter related object details screen opens.
9. Select a related object to map it with the DMO containing the information that you want to show on the timeline.
    
    The Related Object list shows the base timeline object and its parent and child objects.
10. Select the field that associates the related object with the base timeline object.
    
    For example, if the base Timeline object is Account and the related object is Contact, then select the Person Contact Id field from the Account object, which is a lookup field to the Contact object.
    
    If a related object has only one lookup to the base object, then the field is automatically selected and can’t be changed.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-timeline-264-0-0-production-enus/88f274a9-f40e-4126-a785-79e05a6fccad/images/icon_note.png)
    
    Note Enhanced Timeline doesn't support encrypted fields. Make sure any field you choose isn’t encrypted.
11. Click **Next**.
12. Select the data space that’s associated with the DMO containing the information that you want to show on the timeline.
    
    To see the associated engagement events on the timeline, users, for example contact center agents, must have access to the selected data space.
13. Select the engagement DMO that you want to show engagement events on the timeline from.
    
    You can add only one DMO per base object for showing Data Cloud events on the timeline. To increase the limit to three DMOs, ask your Salesforce administrator to open a case with Salesforce Customer Support. See [How to create a case with the Feature Activations & Limits Team](https://help.salesforce.com/s/articleView?id=000391052&type=1&language=en_US).
    
    Use the Related DMOs option to select the engagement DMOs that have a relationship with the selected related object. The All DMOs option can be used to select any engagement DMO available in the Data Cloud org.
14. Select the field corresponding to the ID field of the selected related object.
    
    For example, if the selected related object in the Enter related object details screen is Contact, then select a field of the engagement DMO that corresponds to the ID field of the Contact object.
15. Add conditions for showing records on the timeline, and then click **Next**.
    
    For example, you can show tasks that aren’t canceled or deferred.
    
    ![Add Related Object window with conditions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-timeline-264-0-0-production-enus/88f274a9-f40e-4126-a785-79e05a6fccad/resources-product/images/feature_timeline/timeline_record_visibility.png)
    
    You can select indexed and nonindexed fields to define up to three filter conditions.
16. Select the Title, Subtitle, and Timestamp fields for the timeline events, and then click **Next**.
    
    Every event on a timeline has a title, an optional subtitle, and a timestamp, which are sourced from fields in the related object.
    
    For title, use the Subject field or similar. For example, Call Customer.
    
    For subtitle, use the Description field or similar. For example, Ask about an upcoming event.
    
    The timestamp shows the date and time when an event took place alongside the event on the timeline.
17. Select the fields you want to show on the timeline, and then click **Add**.
18. To save the timeline and make it available for use, click **Activate**.
19. Preview the timeline you configured by selecting a base object record in the View Timeline On field.
    
    ![Preview of the data timeline configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-timeline-264-0-0-production-enus/88f274a9-f40e-4126-a785-79e05a6fccad/resources-product/images/feature_timeline/timeline_preview_data.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-timeline-264-0-0-production-enus/88f274a9-f40e-4126-a785-79e05a6fccad/images/icon_note.png)
    
    Note The timeline notifies agents after fetching Data Cloud engagement events. Agents must click ![Reload icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-timeline-264-0-0-production-enus/88f274a9-f40e-4126-a785-79e05a6fccad/resources-product/images/feature_timeline/timeline_reload_icon.png) to see the events on the timeline.