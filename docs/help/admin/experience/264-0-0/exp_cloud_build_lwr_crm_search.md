---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 724911806a609bc09423c84a24de8c822ccc4d7725e30dcab6ac75628e91c3f7
title: Set Up CRM Object Search in LWR Sites
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/exp_cloud_build_lwr_crm_search.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.exp_cloud_build_lwr_crm_search.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 642a6f213af397723e78273f707e483810eecb579cb7eaf65fa66dfc47c5fc1a
description: Set up a CRM search page so your site visitors can search for CRM records, such as cases, accounts, leads, opportunities, and knowledge articles, in LWR sites. Visitors can filter and sort the search results, making it easier to find what they need. You can create and save search configurations to display only the information you need and apply that configuration to multiple sites. You can customize the labels, buttons, background and images of the No Results panel, object navigation panel, and filter panel to compliment your company’s brand.
products:
  - Experiences
release: "264"
---
# Set Up CRM Object Search in LWR Sites

Set up a CRM search page so your site visitors can search for CRM records, such as cases, accounts, leads, opportunities, and knowledge articles, in LWR sites. Visitors can filter and sort the search results, making it easier to find what they need. You can create and save search configurations to display only the information you need and apply that configuration to multiple sites. You can customize the labels, buttons, background and images of the No Results panel, object navigation panel, and filter panel to compliment your company’s brand.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d100422e29">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100422e29 ">To create an Experience Cloud site:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100422e29 ">Create and Set Up Experiences</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100422e29 ">To customize an Experience Cloud site:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100422e29 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>
                <li>Be a member of the site AND an experience admin, publisher, or builder in that
                  site</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d100422e29 ">To publish an Experience Cloud site:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d100422e29 ">
              <ul>
                <li>Be a member of the site AND Create and Set Up Experiences<p>OR</p>
                </li>
                <li>Be a member of the site AND an experience admin or publisher in that site </li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

Before you use CRM Search, review these limitations.

- Site visitors can search for any [object supported by UI API](https://developer.salesforce.com/docs/atlas.en-us.uiapi.meta/uiapi/ui_api_all_supported_objects.htm), except Files.
- Filtering isn’t supported for all data types.
- For cases, the hover functionality isn’t supported for the Subject field.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Searches with partial keywords return records that contain words starting with the characters entered in the Search field. If a user enters a misspelled word in the Search field, CRM Object Search attempts to correct the word and provides search results for records that contain the corrected words.