---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29d6b50f6e55590b8e3107672e5cb2741b1c463b060036d04863031912900655
title: Configure and Use Timeline in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_timelines.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_timelines.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6d4e6684ec31cffc5470789280a090c5bcdeff4ca9ed071c3b9cca64f785ad6
description: Give caseworkers and other users a chronological view of a constituent's interactions with your agencies. With a timeline, caseworkers can see all past interactions, cases, complaints, referrals, and care plans with a constituent. Visualize the information chronologically, and click any event to see more information and related details.
products:
  - Public Sector
release: "264"
---
# Configure and Use Timeline in Public Sector

Give caseworkers and other users a chronological view of a constituent's interactions with your agencies. With a timeline, caseworkers can see all past interactions, cases, complaints, referrals, and care plans with a constituent. Visualize the information chronologically, and click any event to see more information and related details.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

- **[How Timeline Works in Public Sector Solutions](https://help.salesforce.com/s/articleView?id=ind.psc_admin_timelines.htm&release=264.0.0&type=5)**  
    A timeline lets users see data from objects as a sequence of events happening over time. You determine what information shows on the timeline by choosing the base (or primary) object and the related objects. You can use standard objects or custom objects.
- **[Set Up a Timeline in Public Sector Solutions](https://help.salesforce.com/s/articleView?id=ind.psc_admin_timelines.htm&release=264.0.0&type=5)**  
    Configure interactive timelines that provide access to information about constituents.
- **[Add Timeline to a Record Page](https://help.salesforce.com/s/articleView?id=ind.psc_admin_timelines.htm&release=264.0.0&type=5)**  
    To let your Public Sector Solutions users see the Timeline and its data, add it to a Lightning record page.
- **[Add Timeline to Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.psc_admin_timelines.htm&release=264.0.0&type=5)**  
    To let people use Timeline without logging in to Public Sector Solutions, add it to your Experience Cloud site.

## How Timeline Works in Public Sector Solutions

A timeline lets users see data from objects as a sequence of events happening over time. You determine what information shows on the timeline by choosing the base (or primary) object and the related objects. You can use standard objects or custom objects.

A user’s profile permissions determine access to timelines. You can assign a user multiple timeline configurations.

For example, a user profile may have access to timelines that represent business license applications, individual permit applications, inspections, and cases.

Before you start configuring a timeline, identify your requirements. At a minimum, decide which objects are required for the timeline and the information you want it to show.

## Set Up a Timeline in Public Sector Solutions

Configure interactive timelines that provide access to information about constituents.

### Required Editions

Companion org users can use the Data Cloud engagement events. To enable and access Data Cloud features from your companion org, see [Access Data Cloud One from a Companion Org](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_app.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d100671e194">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100671e194 ">To access Public Sector Solutions features:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100671e194 ">Public Sector Access</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100671e194 ">To configure a Timeline:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100671e194 ">Read and Edit access for objects you’re including in the Timeline</td>

              </tr>
            </tbody>
          </table>

1. From Setup, in the Quick Find box, enter Timeline, and then select **Timeline**.
2. Turn on **Timeline Configuration**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note Enabling Timeline is a one-time task. After you enable Timeline in your org, you can’t disable it.
3. Click **New Timeline**.
    1. Enter a name for the timeline.
    2. Enter an API name for the timeline, or accept the name that's automatically generated.
    3. Select an object that serves as the basis for the timeline.
        
        You can base your timeline on any Salesforce object (standard or custom). You can add related objects to the timeline later.
        
        For example, to see a constituent's case history on a timeline, select the Case object.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
        
        Note If you use a custom object on your timeline, ensure that it displays correctly by making sure it has a custom tab. See [Create a Custom Object Tab](https://help.salesforce.com/s/articleView?id=platform.creating_custom_object_tabs.htm&type=5&language=en_US) for more information.
    4. Click **Save**.
4. On the Global Settings page, turn **Show Age** on to show how old a record of the base or primary object was when an event occurred, along with the date of the event.
    
    For example, you can see the age of a case based on when it was created.
5. If you chose to show age along with the timestamp, choose the field to use for calculating age.
    
    To see the age of a case, select the Created Date field.
    
    ![Global settings page in timeline configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/resources-product/images/feature_timeline/psc_timeline_global_settings.png)
6. Click **Next**.
7. On the Timeline Related Objects page, click **Add Related Object**.
    1. Select a related object (standard or custom) that contains information you want to display on the timeline.
        
        You can add up to five related objects per base object. If an object has record types, you can select up to three record types by default. Contact Salesforce Support if you want to increase the record type limit to five.
        
        A related object for a Timeline anchor object must have a direct lookup to the anchor object.
    2. Select the field that associates the related object with the base timeline object, then click **Next**.
        
        If a related object has only one lookup to the base object, then the field is auto-selected and can’t be changed.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
        
        Note Enhanced Timeline doesn't support encrypted fields. Make sure any field you choose isn’t encrypted.
    3. Add conditions for showing records on the timeline. You can add conditions only for indexed fields. Then click **Next**.
        
        For example, you can show tasks that aren’t canceled or deferred.
        
        ![Add Related Object window with conditions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/resources-product/images/feature_timeline/psc_timeline_record_visibility.png)
    4. Select the Title, Subtitle, Timestamp, and Summary Field fields for the timeline events, and select whether to let users create records from the timeline. Then click **Next**.
        
        Every event on a timeline has a title, an optional subtitle, a timestamp, and an optional summary, which are sourced from fields in the related object.
        
        Title
        
        You can use something like a Subject field. For example, "In-Home Aide."
        
        Subtitle
        
        You can use something like a Description field. For example, "In-home support needed for quality of life."
        
        Timestamp
        
        Select a field that’s likely to have a value. You can only use fields that are indexed, such as Created Date. See [Indexes](https://developer.salesforce.com/docs/atlas.en-us.salesforce_large_data_volumes_bp.meta/salesforce_large_data_volumes_bp/ldv_deployments_infrastructure_indexes.htm) for information on how to create custom indexes on other fields. The timestamp appears alongside the event on the timeline. Events without a timestamp don’t appear on the timeline.
        
        Summary Field
        
        Select a field that contains the summary that you want to show on Timeline. You can select only the string, text, and text area fields. Users, for example contact center agents, can read the summary to get a quick overview of an event and provide personalized support to customers. To see the Summary Field field, see [Enable Summary](https://help.salesforce.com/s/articleView?id=ind.timeline_enable_summary.htm&type=5&language=en_US). If you don't select a field, the summary card doesn't appear on Timeline.
        
        If you select **Let users create records from timeline**, users with the required permissions can click **New** to create a record directly from the timeline.
    5. Select the fields and related lists that you want to show on the timeline, and then click **Add**.
        
        The selected Summary Field field isn't available for selection on the Fields tab.
        
        If a selected field isn't visible on the page layout of the object it belongs to, it will not appear on the Timeline.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
        
        Note The Timeline configuration doesn't support derived fields. A derived field in Salesforce is a simple field whose value is derived from the value of one or more fields on the same object.
8. To save the timeline and make it available for use, click **Activate**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note To update the timeline configuration, deactivate the timeline, make your updates, and then activate the timeline again. For example, if you enable the Translation Workbench in your org, and you change the language for a user, you must deactivate and reactivate any existing timeline configurations to reflect the translations in the timeline for the user.
9. Preview the timeline you’ve configured by selecting a base object record in the View Timeline On field.
    
    ![Preview of the data timeline configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/resources-product/images/feature_timeline/psc_timeline_preview_data.png)

## Add Timeline to a Record Page

To let your Public Sector Solutions users see the Timeline and its data, add it to a Lightning record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d100671e587">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100671e587 ">To access Public Sector Solutions features:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100671e587 ">Public Sector Access</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100671e587 ">To configure a Timeline:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100671e587 ">Read and Edit access for objects you’re including in the Timeline</td>

              </tr>
            </tbody>
          </table>

1. Go to the record page of the object on which you created a timeline.
2. Select the gear icon on the top-right corner of the page and then click **Edit Page**.
3. Drag the Timeline component to the editable content area.
4. To select the timeline configurations you want to make available to users, click **Select** in the component properties panel.
    
    Only active timeline configurations are available for selection.
    
    ![Lightning App Builder window with Timeline component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/resources-product/images/feature_timeline/psc_timeline_component_lightning_builder.png)
5. In the Timeline window, select the required configurations and then click **OK**.
    
    You can select up to 5 timeline configurations.
6. Save and activate your changes.

## Add Timeline to Your Experience Cloud Site

To let people use Timeline without logging in to Public Sector Solutions, add it to your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d100671e718">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100671e718 ">To access Public Sector Solutions features:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100671e718 ">Public Sector Access</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100671e718 ">To configure a Timeline:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100671e718 ">Read and Edit access for objects you’re including in the Timeline</td>

              </tr>
            </tbody>
          </table>

1. From Setup, in the Quick Find box, enter All Sites and select **All Sites**.
2. Click **Builder** for the site in which you want to add Timeline.
    
    You can add Timeline to only those sites that support record detail pages.
3. Select the required record page from the Home menu.
4. Drag the **Timeline** component from the Components menu to the relevant content area.
5. In the Timeline properties panel, click **Select…**.
6. In the Timeline window, select the required configurations and then click **OK**.
    
    You can select up to five configurations.
7. Publish your changes.