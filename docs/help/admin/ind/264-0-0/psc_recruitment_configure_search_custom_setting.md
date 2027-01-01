---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: efbea6151b835a17b1789439521c58d0eb72e8a2fb58a9d01bbd1afda6cfadfb
title: Map Your Job Application Search Configuration to the Search Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_configure_search_custom_setting.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_configure_search_custom_setting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1831e7e8ecd1e78b2f97ca44d2a8c2d548fe34d345da6d5be0e1887aac676ca6
description: The Search action on the Application Form Relations related list starts the search experience for the Job Application Search configuration. If you created your own search configuration, configure the Search action to use your configuration by updating the Job Application Search custom setting.
products:
  - Public Sector
release: "264"
---
# Map Your Job Application Search Configuration to the Search Action

The Search action on the Application Form Relations related list starts the search experience for the Job Application Search configuration. If you created your own search configuration, configure the Search action to use your configuration by updating the Job Application Search custom setting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27817e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27817e60 ">To edit custom settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27817e60 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27817e60 ">To edit profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27817e60 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Custom Settings, and then select **Custom Settings**.
2. For Job Application Search, click **Manage**.
3. To specify the custom setting data for the first time, click **New**. To edit existing data, click **Edit**.
4. In Search Configuration, enter the API name of the search criteria configuration that you want to use as the default configuration.
5. Save your changes.
6. Give recruiters and HR specialists access to the custom setting through their user profile.
    1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
    2. Click the name of the profile that you want to edit.
    3. Select **Custom Setting Definitions**, and then click **Edit**.
    4. Select **Job Application Search**, and click **Add**.
    5. Save your changes.