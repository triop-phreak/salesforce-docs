---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0624277f51f2751afd554a7e3a0eb6dbf76b4f6114b1eed0443451045b5f4a05
title: Configure Activity Timeline General Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_timeline_configure_timeline_general_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_configure_timeline_general_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b1d67268d636a1d33d9119fe7e388834908cdb5fbac13fc41401fe211238b189
description: Customize the Activity Timeline by setting a default view, enabling visit-related information, and managing activity filters. Determine how users view engagement history and navigate activities across accounts and territories.
products:
  - Life Sciences
release: "264"
---
# Configure Activity Timeline General Settings

Customize the Activity Timeline by setting a default view, enabling visit-related information, and managing activity filters. Determine how users view engagement history and navigate activities across accounts and territories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d207768e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d207768e66 ">To access activity timeline settings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d207768e66 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Prerequisites:

- Set up the picklist values for roles in provider affiliation. See [Customize Picklist Values for Affiliations](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_customize_picklist_values.htm&release=264.0.0&type=5 "To make it easier for your sales rep to select the appropriate options, customize the picklist values for fields in the Provider Affiliation object.").
- Verify that the AffiliationReciprocalHandler trigger handler is enabled.
- To apply territory filters and view results, enable View All Records access on the Visit object to all your desired profiles.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Activity Timeline**, and then select **Activity Timeline General Settings**.
3. In Apply Settings To, select whether you want to apply the settings to all the profiles in your org or to a specific profile.
    1. To apply the settings to all the profiles in your org, select **Org Default**.
    2. To apply the settings to a specific profile in your org, select **Profile**.
4. Under Default View Setting, select **Default to user’s last submitted visit**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note When selected, the activity timeline loads to the last completed visit, which is marked with a red line. If no visit has been submitted, the page defaults to show today's activities, and the summary box for the last submitted visit expands automatically.
5. Under Visit Activity Settings, configure these settings as needed.
    
    - Let users view products discussed during visit
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Depending on the sharing setting of Provider Visit Product Detailing, users may view products discussed during the visit across territories.
    - Let users view samples discussed during visit
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Depending on the sharing setting of Product Disbursement, users may view samples dropped during the visit across territories.
    - Show territory in visit header
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Make sure that activity headers are configured properly. See [How Dynamic Text in Custom Labels Works](https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_how_dynamic_text_in_custom_labels_works.htm&language=en_US).
    - Show intelligent content thumbnails
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Depending on the intelligent content distribution, users may view intelligent content shared during the visit across territories.
6. Under Territory Filters Settings, configure these settings as needed.
    
    - Use territory filter: Allows users to switch between activities in their own territory and all territories.
    - Default territory filter to All: Displays activities across territories by default. The territory filter doesn't apply to activities that aren't associated with a territory; for example, assessment task.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note
    
    Ensure that appropriate sharing settings are configured so that activities from outside the user’s territory are shown in the Activity Timeline when the filter is enabled.
7. Under Address Filter Setting, select **Use address filter**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note
    
    On activity timeline and calendar views, if All is selected in the address filter, all records are shown regardless of whether they have an associated Contact Point Address record.
    
    If an address became inactive, the activities tied to the address continue to appear in the timeline.
    
    When users switch between the calendar view and the timeline view, their selected filters are preserved across both display modes.
8. Under Activity Rollup Setting, select **Roll up HCP activities to the HCO account**.
9. Under Affiliation Roles Setting, add the affiliation roles from available values to selected values.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note To use the affiliation filter on the timeline and calendar views, you must enable the Activity Rollup Setting and have provider affiliation records.
10. Save your changes.