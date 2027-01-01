---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1154c79037ecd3fa5cf5ae47ce0001306f354d9a003ff383bd609d96d2abd23a
title: Configure Path Settings for Engagement Interactions in Contact Center
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_contact_center_configure_path_settings_for_engagement_interactions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_contact_center_configure_path_settings_for_engagement_interactions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c92749cc11ba92d9bd1bcacd69c705d21e490cc62ecf340e190b305371a1a6ab
description: Help contact center agents view the progression of patient interactions, from the initial call to identity verification and resolution. Set up a path to display the status of the engagement interaction.
products:
  - Health
release: "264"
---
# Configure Path Settings for Engagement Interactions in Contact Center

Help contact center agents view the progression of patient interactions, from the initial call to identity verification and resolution. Set up a path to display the status of the engagement interaction.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d205845e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d205845e66 ">To use the Contact Center for Health Cloud </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d205845e66 ">Contact Center for Health Cloud permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Path Settings, and then select **Path Settings**.
2. Click **Enable**.
3. Click **New Path**.
4. In the Name Your Path and Choose an Object window, add the following details.
    1. In Path Name, enter Engagement Interaction Path.
    2. In API Reference Name, Engagement\_Interaction\_Path is auto-populated. Keep it as is.
    3. In Object, select **Engagement Interaction**.
    4. In Record Type, leave the default value, –Master–.
    5. For Picklist, select **Status**.
    6. Click **Next**.
        
        ![Engagement path details added for Path Name, Object, Record Type, and Picklist.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/path_settings_contact_center.png)
5. In the Select Fields and Provide Guidance window, add fields for each status value.
    1. Click **Add/Update Fields**.
    2. Move fields from the Available column to the Selected Fields column.
    3. Add guidance for success.
    4. Save your changes.
6. Click **Next**.
7. Select **Activate Your Path**.
8. To display a celebratory animation when users complete the path, select **Enable Celebrations**, and add these details:
    1. Select the picklist value for celebration.
    2. Select a Celebration Frequency.
    3. Click **Finish**.

#### See Also

- [View the Status of Engagement in the Contact Center](https://help.salesforce.com/s/articleView?id=ind.contact_center_view_the_status_of_engagement.htm&type=5&language=en_US)
- [Configure a Path Assistant on Engagement Interactions](https://help.salesforce.com/s/articleView?id=ind.configure_a_path_assistant_on_engagement_interactions.htm&type=5&language=en_US)