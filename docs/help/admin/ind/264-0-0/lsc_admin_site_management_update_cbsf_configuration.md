---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e9daa6998b0d84a3881eacbd8ef0979689a24ee4545ec0d2a78b9093257a0298
title: Update the Searchable Object Configuration in Criteria-Based Search and Filter
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_admin_site_management_update_cbsf_configuration.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_admin_site_management_update_cbsf_configuration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a00dd16891f9b3fd3f871b28ff015532a646701e0f142216612ae9a952c6854
description: In Criteria-Based Search and Filter, to map the search criteria fields to specific fields in the relevant source objects, update the searchable object configuration. Users can view the suggested options as they type the keywords, making the search faster.
products:
  - Life Sciences
release: "264"
---
# Update the Searchable Object Configuration in Criteria-Based Search and Filter

In Criteria-Based Search and Filter, to map the search criteria fields to specific fields in the relevant source objects, update the searchable object configuration. Users can view the suggested options as they type the keywords, making the search faster.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud or Health Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d111199e55">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d111199e55 ">To update the searchable object configuration:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d111199e55 ">
              <p>Health Cloud Starter</p>
              <p>AND</p>
              <p>Criteria-Based Search and Filter</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Study
                Manager for Site Management</p>
            </td>
          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note After you map the fields, the text fields in the source object appear as type ahead fields in the search criteria fields, and picklist fields appear as picklists.

Before you map the fields, make sure that Criteria-Based Search and Filter is enabled.

1. From Setup, in the Quick Find box, enter Criteria-Based Search and Filter and select it.
2. Go to Searchable Object Configuration, and then click **Site Investigator Search**.
3. In Criteria Field Mapping, click the edit icon.
4. Select the values in the Source Object, Source Field Type, and Source Object Field columns, and save your changes.