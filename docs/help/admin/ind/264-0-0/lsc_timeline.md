---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c7be5da7fdb7fb9663ae2f2e77fb520bdca63663eeb37a0ed9418750bcc6375
title: View Events Using Enhanced Timeline in Life Sciences Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_timeline.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_timeline.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9498ea454cd855b6640defbd6364cffcf951f87cf02b1307c904954ca52ec285
description: The Enhanced Timeline component shows key events relating to a person or a resource in one place, so your users can see information from a single source of truth.
products:
  - Life Sciences
release: "264"
---
# View Events Using Enhanced Timeline in Life Sciences Cloud

The Enhanced Timeline component shows key events relating to a person or a resource in one place, so your users can see information from a single source of truth.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: Lightning Experience</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table>

- **[How Enhanced Timeline Works in Life Sciences Cloud](https://help.salesforce.com/s/articleView?id=ind.lsc_timeline.htm&release=264.0.0&type=5)**  
    A timeline lets users see data from objects as a sequence of events happening over time. You determine what information shows on the timeline by choosing the base (or primary) object and the related objects. You can use standard objects or custom objects.
- **[Set Up a Enhanced Timeline in Life Sciences Cloud](https://help.salesforce.com/s/articleView?id=ind.lsc_timeline.htm&release=264.0.0&type=5)**  
    Configure interactive timelines that provide access to information about patients.
- **[Add Enhanced Timeline to a Record Page](https://help.salesforce.com/s/articleView?id=ind.lsc_timeline.htm&release=264.0.0&type=5)**  
    To let your Life Sciences Cloud users see the Timeline and its data, add it to a Lightning record page.
- **[Add Enhanced Timeline to Your Experience Cloud Site](https://help.salesforce.com/s/articleView?id=ind.lsc_timeline.htm&release=264.0.0&type=5)**  
    To let people use Timeline without logging in to Life Sciences Cloud, add it to your Experience Cloud site.

## How Enhanced Timeline Works in Life Sciences Cloud

A timeline lets users see data from objects as a sequence of events happening over time. You determine what information shows on the timeline by choosing the base (or primary) object and the related objects. You can use standard objects or custom objects.

A user’s profile permissions determine access to timelines. You can assign a user multiple timeline configurations.

For example, a user profile can have access to timelines that represent medical data, engagement data, and assessment data.

Before you start configuring a timeline, identify your requirements. At a minimum, decide which objects are required for the timeline and the information you want it to show.

## Set Up a Enhanced Timeline in Life Sciences Cloud

Configure interactive timelines that provide access to information about patients.

Companion org users can use the Data Cloud engagement events. To enable and access Data Cloud features from your companion org, see [Access Data Cloud One from a Companion Org](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_one_app.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d60699e203">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60699e203 ">To access a Timeline:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60699e203 ">Industries Service Excellence permission set license or Industries Sales Excellence
                  permission set license</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60699e203 ">To configure a Timeline:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60699e203 ">Read and edit access for objects you’re including on the Timeline</td>

              </tr>
            </tbody>
          </table>

1. From Setup, in the Quick Find box, enter Timeline, and then select **Timeline**.
2. Turn on **Timeline Configuration**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Enabling Timeline is a one-time task. After you enable Timeline in your org, you can’t disable it.
3. Click **New Timeline**.
    1. Enter a name for the timeline.
    2. Enter an API name for the timeline, or accept the name that's automatically generated.
    3. Select an object that serves as the basis for the timeline.
        
        You can base your timeline on any Salesforce object (standard or custom). You can add related objects to the timeline later.
        
        For example, to represent a patient's medical history on a timeline, select Account as the timeline object.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note If you use a custom object on your timeline, ensure that it displays correctly by making sure it has a custom tab. See [Create a Custom Object Tab](https://help.salesforce.com/s/articleView?id=platform.creating_custom_object_tabs.htm&type=5&language=en_US) for more information.
    4. Click **Save**.
4. On the Global Settings page, turn **Show Age** on to show how old a record of the base or primary object was when an event occurred, along with the date of the event.
    
    If the base object is Person Account and the person was five years and two months old when they were vaccinated, that is shown alongside the vaccination event on the timeline.
5. If you chose to show age along with the timestamp, choose the field to use for calculating age.
    
    To show the age of the patient, select the **Birthdate** field.
    
    ![Global settings page in timeline configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/resources-product/images/feature_timeline/hc_timeline_global_settings.png)
6. Click **Next**.
7. On the Timeline Related Objects page, click **Add Related Object**.
    1. Select a related object (standard or custom) that contains information you want to display on the timeline.
        
        You can add up to five related objects per base object. If an object has record types, you can select up to three record types by default. Contact Salesforce Support if you want to increase the record type limit to five.
        
        A related object for a Timeline anchor object must have a direct lookup to the anchor object.
    2. Select the field that associates the related object with the base timeline object, then click **Next**.
        
        If a related object has only one lookup to the base object, then the field is auto-selected and can’t be changed.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Enhanced Timeline doesn't support encrypted fields. Make sure any field you choose isn’t encrypted.
    3. Add conditions for showing records on the timeline. You can add conditions only for indexed fields. Then click **Next**.
        
        For example, you can show tasks that aren’t canceled or deferred.
        
        ![Add Related Object window with conditions](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/resources-product/images/feature_timeline/timeline_record_visibility.png)
    4. Select the Title, Subtitle, Timestamp, and Summary Field fields for the timeline events, and select whether to let users create records from the timeline. Then click **Next**.
        
        Every event on a timeline has a title, an optional subtitle, a timestamp, and an optional summary, which are sourced from fields in the related object.
        
        Title
        
        You can use something like a Subject field. It might be something like "Care Plan for Smoking Cessation."
        
        Subtitle
        
        You can use something like a Description field. It might be something like "Charles Green has consistently lower oxygen levels and this care plan is to help him quit smoking."
        
        Timestamp
        
        Select a field that’s likely to have a value. You can only use fields that are indexed, such as Created Date. See [Indexes](https://developer.salesforce.com/docs/atlas.en-us.salesforce_large_data_volumes_bp.meta/salesforce_large_data_volumes_bp/ldv_deployments_infrastructure_indexes.htm) for information on how to create custom indexes on other fields. The timestamp appears alongside the event on the timeline. Events without a timestamp don’t appear on the timeline.
        
        Summary Field
        
        Select a field that contains the summary that you want to show on Timeline. You can select only the string, text, and text area fields. Users, for example contact center agents, can read the summary to get a quick overview of an event and provide personalized support to customers. To see the Summary Field field, see [Enable Summary](https://help.salesforce.com/s/articleView?id=ind.timeline_enable_summary.htm&type=5&language=en_US). If you don't select a field, the summary card doesn't appear on Timeline.
        
        If you select **Let users create records from timeline**, users with the required permissions can click **New** to create a record directly from the timeline.
    5. Select the fields and related lists that you want to show on the timeline, and then click **Add**.
        
        The selected Summary Field field isn't available for selection on the Fields tab.
        
        If a selected field isn't visible on the page layout of the object it belongs to, it will not appear on the Timeline.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note The Timeline configuration doesn't support derived fields. A derived field in Salesforce is a simple field whose value is derived from the value of one or more fields on the same object.
8. To save the timeline and make it available for use, click **Activate**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note To update the timeline configuration, deactivate the timeline, make your updates, and then activate the timeline again. For example, if you enable the Translation Workbench in your org, and you change the language for a user, you must deactivate and reactivate any existing timeline configurations to reflect the translations in the timeline for the user.
9. Preview the timeline you’ve configured by selecting a base object record in the View Timeline On field.
    
    ![Preview of the data timeline configuration](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/resources-product/images/feature_timeline/hc_timeline_preview_data.png)

## Add Enhanced Timeline to a Record Page

To let your Life Sciences Cloud users see the Timeline and its data, add it to a Lightning record page.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d60699e602">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60699e602 ">To access a Timeline:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60699e602 ">Industries Service Excellence permission set license or Industries Sales Excellence
                  permission set license</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60699e602 ">To configure a Timeline:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60699e602 ">Read and edit access for objects you’re including on the Timeline</td>

              </tr>
            </tbody>
          </table>

1. Go to the record page of the object on which you created a timeline.
2. Select the gear icon on the top-right corner of the page and then click **Edit Page**.
3. Drag the Timeline component to the editable content area.
4. To select the timeline configurations you want to make available to users, click **Select** in the component properties panel.
    
    Only active timeline configurations are available for selection.
    
    ![Lightning App Builder window with Timeline component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/resources-product/images/feature_timeline/hc_timeline_component_lightning_builder.png)
5. In the Timeline window, select the required configurations and then click **OK**.
    
    You can select up to 5 timeline configurations.
6. Save and activate your changes.

## Add Enhanced Timeline to Your Experience Cloud Site

To let people use Timeline without logging in to Life Sciences Cloud, add it to your Experience Cloud site.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d60699e733">User Permissions Needed</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60699e733 ">To access a Timeline:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60699e733 ">Industries Service Excellence permission set license or Industries Sales Excellence
                  permission set license</td>

              </tr>
              <tr class="">
                <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d60699e733 ">To configure a Timeline:</td>

                <td class="slds-cell-wrap" style="vertical-align:top;" headers="d60699e733 ">Read and edit access for objects you’re including on the Timeline</td>

              </tr>
            </tbody>
          </table>

1. From Setup, in the Quick Find box, enter All Sites and select **All Sites**.
2. Click **Builder** for the site in which you want to add Enhanced Timeline.
    
    You can add Enhanced Timeline to only those sites that support record detail pages.
3. Select the required record page from the Home menu.
4. Drag the **Timeline** component from the Components menu to the relevant content area.
    
    In Experience Cloud, the component is called Timeline, not Enhanced Timeline.
5. In the Timeline properties panel, click **Select…**.
6. In the Timeline window, select the required configurations and then click **OK**.
    
    You can select up to five configurations.
7. Publish your changes.