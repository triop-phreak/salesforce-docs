---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 235f9331ece53ad1701dfba6b05a08af3ae7cdce5c283c34646e7f30653237a3
title: Configure Standard Activities for Activity Timeline
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_activity_timeline_configure_standard_activities.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_activity_timeline_configure_standard_activities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 24514231771d02f5d467e13737cae60ccedcfd57e27635ac1820dce5b348a1aa
description: Specify which standard activities appear in the Activity Timeline and Calendar views, and define the fields that appear when a user expands these activities.
products:
  - Life Sciences
release: "264"
---
# Configure Standard Activities for Activity Timeline

Specify which standard activities appear in the Activity Timeline and Calendar views, and define the fields that appear when a user expands these activities.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d165958e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d165958e64 ">To access activity timeline settings</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d165958e64 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

To show additional details when users expand an activity, create a field set for each supported standard activity object and include the preferred fields. For instructions, see [Create and Edit Field Sets](https://help.salesforce.com/s/articleView?id=platform.fields_editing_field_sets.htm&language=en_US).

Activity timeline supports these standard activities.

- Assessment Task
- Visit
- Life Science Email
- Inquiry
- Survey Response

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note

The email template thumbnail appears in a dedicated section of the expanded activity view. It always appears after the Life Sciences Email baseline fields. The placement is fixed and can't be customized using the field set configuration.

The Survey Response object doesn't support field set configuration because it isn't available in Object Manager. Consequently, expanding a survey response in the timeline displays only the response name.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Activity Timeline**, and then select **Activity Timeline Visibility Settings**.
3. In Apply Settings To, select whether you want to apply the settings to all the profiles in your org or to a specific profile.
    1. To apply the settings to all the profiles in your org, select **Org Default**.
    2. To apply the settings to a specific profile in your org, select **Profile**.
4. Under Standard Activities Settings, select the field sets corresponding to each object present in Activity Objects list.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note The timeline shows a maximum of 6 fields from the selected field set. If you don't select a field set for an object, the expanded view shows only the Name field. In the expanded view of a visit activity, the Product,Sample, and Intelligent Content thumbnail sections appear in addition to the six fields from the field set.
5. Deselect **Active** if you don’t want to include activities related to the selected object.
6. Save your changes.