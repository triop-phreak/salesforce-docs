---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2d7577633238daa6c6b964f78b9d1ebcea4bbdfa12efe5867d40d4c9475b6c01
title: Configure Visit Information Fields
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_configure_info_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_configure_info_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e8932ab207b575b3783e8abea6a36a4245778708ad2eed2dc2250d98082cc344
description: Customize what's shown in the Visit Information section at the top of a page by adding fields from the Visit and Provider Visit objects.
products:
  - Life Sciences
release: "264"
---
# Configure Visit Information Fields

Customize what's shown in the Visit Information section at the top of a page by adding fields from the Visit and Provider Visit objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d119632e39">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d119632e39 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d119632e39 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note Custom fields created on the Visit object are not rendered on the web version of the Visit Engagement page. To show custom fields on the web version of the page, create them on the Provider Visit object and add them to the Provider Visit page layout.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important All fields in the **Visit Engagement** related list require at least Read field-level security (FLS) for all profiles and permission sets assigned to the layout that shows the related list. When a related-list field is not readable for a user, the related list can fail to load. To prevent loading failures, grant Read FLS on all related-list fields for the assigned profiles and permission sets.

1. From Setup, open Object Manager.
2. Select the Visit object and open Page Layouts.
3. Edit the layout assigned to your field users.
4. Add supported fields such as Channel and Status to the Visit page layout.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note
    
    On the desktop site, the Visit Engagement page supports a specific set of standard Visit fields. The **Account**, **Place**, **Planned Start Time**, and **Planned End Time** fields always appear. **Record Type ID**, **Channel**, **Status**, and **Parent Organization ID** appear only when you add them to the Visit page layout. Fields outside this set, such as **Visit Priority**, don't appear on the desktop site even if they're on the Visit page layout and appear on the Visit record detail page.
    
    Excluded Visit fields: OwnerId, ProviderVisit, system fields, ID fields, and formula fields that aren't read-only.
    
    The app removes these ProviderVisit fields before inserting Visit fields: VisitId, AccountId, PlannedStartTime, PlannedEndTime, Place, Channel, Status, and RecordTypeId.
5. Save your changes.
6. Find the Visit Provider page and edit it.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)
    
    Important Don't configure the AdditionalInformation field on the Visit Engagement page. The system populates this field automatically with JSON that stores internal data from when the Visit was submitted. Because the system manages this field, it doesn't accept user input.
    
    1. Add standard Life Sciences Cloud fields such as Is Confirmed.
    2. Create custom fields on the Provider Visit object and add them to this page layout to capture unique business data.
7. Click **Save**.