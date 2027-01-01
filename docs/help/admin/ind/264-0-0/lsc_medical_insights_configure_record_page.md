---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c72e4dd13fe96bc2b9c9c5c883ba5a21e45a24a6ed5d1ce8177302c4e46d1069
title: Customize Medical Insights Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_medical_insights_configure_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_medical_insights_configure_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9c59c3c49691cd0d8b8c8cd20932925a8e69810ec78e82ab7416f9f6e6552784
description: Use Lightning App Builder to customize the Medical Insights record page. Update the template and remove the Activity component for a streamlined user experience.
products:
  - Life Sciences
release: "264"
---
# Customize Medical Insights Record Page

Use Lightning App Builder to customize the Medical Insights record page. Update the template and remove the Activity component for a streamlined user experience.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d155469e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d155469e68 ">To customize medical insights record page:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d155469e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Medical Insights.**
2. Select a record from the list.
3. Click the ![gear icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_gear.png) icon, and then select **Edit Page**.
4. To change the template, select the current page template and click the **Change** button next to the Template value.
    1. Select **Header and One Region** template.
    2. Click **Next** and then **Done**.
5. To remove the Activity component, select the component and click the ![delete icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/lsc_delete_bin_icon.png) icon on the component's upper right corner.
6. Save your changes.
7. If prompted, activate the updated record page.
    1. Assign the page to apps, record types and profiles.
    2. Select Life Sciences Commercial for app and desktop and phone for the app’s form factors.
    3. Select master record type.
    4. Select system administrator and Life Sciences Field Sales Representative profiles.
    5. Review the assignments and save your changes.