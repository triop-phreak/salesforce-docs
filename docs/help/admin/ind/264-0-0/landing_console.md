---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 290f39c2647ed5da5e4a2088dd2b8b04fc399f0f7492bf8566f6036ca906efe5
title: Customize the Health Cloud Console (Managed Package Feature)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/landing_console.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.landing_console.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d17c4734df7ce2f129c8c03311e1cfef9027eaa738769b96f30ca58d43366bf0
description: We’ve built the Health Cloud console to be a powerful tool that you can tailor to fit how your organization manages people and the activities related to their care. From translating labels, using your own timeline icons, or changing fields in the patient card, you have the flexibility to make the console work the way your users work. Although not every component of a managed package is customizable, you can edit the key components to make your instance of Health Cloud fit your users' needs.
products:
  - Health
release: "264"
---
# Customize the Health Cloud Console (Managed Package Feature)

We’ve built the Health Cloud console to be a powerful tool that you can tailor to fit how your organization manages people and the activities related to their care. From translating labels, using your own timeline icons, or changing fields in the patient card, you have the flexibility to make the console work the way your users work. Although not every component of a managed package is customizable, you can edit the key components to make your instance of Health Cloud fit your users' needs.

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
    </table> ![Banner image of Astro running on a path dressed as a doctor](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/Help_AstroScrubs_111521_zh.png)

## Learn About the Health Cloud Console

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:26.666666666666668%">
          <col style="width:6.666666666666667%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">Data Models</td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="width:40px;margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/doc_icon.png" alt="Icon of a book"></span>
            </td>

            <td class="slds-cell-wrap" style="text-align:left;vertical-align:top;">
              <p>Explore the Health Cloud data models and objects that appear in the console.</p>
              <ul>
                <li>
                  <a href="https://developer.salesforce.com/docs/atlas.en-us.health_cloud_object_reference.meta/health_cloud_object_reference/sforce_api_objects.htm" target="_blank">Health Cloud Data Model</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

## Customize the Console

- **[Customize Patient or Member Information (Managed Package Feature)](https://help.salesforce.com/s/articleView?id=ind.admin_patient_card_overview.htm&release=264.0.0&type=5)**  
    Provide care coordinators and managers with important information about a patient or member by configuring components in the console. Arrange the Highlights Panel, Patient Card, Patient Info, and Patient Navigation components to fit the way your care coordinators work.
- **[Control Access to Patient or Member Lists](https://help.salesforce.com/s/articleView?id=ind.admin_patient_list_sharing.htm&release=264.0.0&type=5)**  
    By default, any patient or member list created in your org is available to all users with access to the Health Cloud console. Use sharing settings to control access to patient or member lists.
- **[Customize Patient or Member Lists (Managed Package Feature)](https://help.salesforce.com/s/articleView?id=ind.admin_cross_object_rel.htm&release=264.0.0&type=5)**  
    Cross-object relationships control which objects and fields appear in the filter selection options when creating patient or member lists.
- **[Refine the Householding Map for Care Coordinators (Managed Package Feature)](https://help.salesforce.com/s/articleView?id=ind.admin_household_overview.htm&release=264.0.0&type=5)**  
    The householding map brings together patients or members, care plans, caregivers, households, businesses, and other people in one view. You can change the roles and relationships that appear in the map.
- **[Customize the Timeline View (Managed Package Feature)](https://help.salesforce.com/s/articleView?id=ind.admin_config_timeline.htm&release=264.0.0&type=5)**  
    Add or remove healthcare events from the timeline view to give care coordinators and patients a chronological view of healthcare events. This topic applies to legacy Timeline, not Enhanced Timeline.
- **[Manage Life Events (Managed Package Feature)](https://help.salesforce.com/s/articleView?id=ind.admin_manage_life_event_types.htm&release=264.0.0&type=5)**  
    Capture events and milestones in a patient’s life with Life Events. You can create custom life event types, activate or deactivate them, and make them unique. You also can hide sensitive life event types, change the default icons that represent the life event types, and choose the details your users see when they hover over a life event.
- **[Show Data Sources with Custom Icons (Managed Package Feature)](https://help.salesforce.com/s/articleView?id=ind.admin_custom_icons.htm&release=264.0.0&type=5)**  
    You can supply your own icons to help users interpret information at a glance.
- **[Customize Health Cloud Labels (Managed Package Feature)](https://help.salesforce.com/s/articleView?id=ind.admin_customize_labels.htm&release=264.0.0&type=5)**  
    If you want to change the delivered labels to suit your org, here’s a quick and easy way to do that.
- **[Translate Health Cloud Labels (Managed Package Feature)](https://help.salesforce.com/s/articleView?id=ind.admin_override_custom_labels.htm&release=264.0.0&type=5)**  
    The custom labels that are delivered with the Health Cloud package can’t be edited, but you can override them by creating a translated version of the label.
- **[Localize Labels in Multilingual Orgs (Managed Package Feature)](https://help.salesforce.com/s/articleView?id=ind.admin_localize_labels.htm&release=264.0.0&type=5)**  
    If you have a multilingual org, use the Translation Workbench to localize the labels in the Health Cloud console. Specify languages you want to translate, create translations for customizations you’ve made, and override the labels in Health Cloud.