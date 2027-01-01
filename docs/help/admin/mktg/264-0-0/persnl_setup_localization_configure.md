---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7429630e9e4b4178bbfa205a36659cff498931e96d5d9d3d07c56b93eea403b3
title: Configure Localization for Salesforce Personalization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/persnl_setup_localization_configure.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.persnl_setup_localization_configure.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a3d73164a35cfdb03ce5a293d0ff64ecbd4b2abbd04c1b46e693fe0ffda489fb
description: Configure localization in Salesforce Personalization Setup to deliver recommendations in your customers' preferred languages.
products:
  - Marketing
  - Salesforce Personalization
  - Marketing Cloud Next
release: "264"
---
# Configure Localization for Salesforce Personalization

Configure localization in Salesforce Personalization Setup to deliver recommendations in your customers' preferred languages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32558e43">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32558e43 ">To configure localization:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32558e43 ">Change and Edit</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Personalization, and then select **Personalization Setup**.
    
    If you already have the recommender open, go to the next step.
2. Under Personalization Setup Options, click the **Advanced Setup** tab.
3. In the Localization section, turn on **Localization**.
4. Click **Select Data Space**.
5. Select a data space that contains the data graphs you want to localize.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note The selected data space must have Salesforce foundational data already deployed.
6. Define the item localization Data Model Object (DMO):
    
    - Select an item data graph containing a DMO with a locale-related field.
    - Select the localization DMO and field used to determine the locale.
7. (Optional) Define a profile locale fallback value to determine a locale when a decision request doesn't include one:
    
    - Select a profile data graph containing a DMO with a locale-related field.
    - Select the locale-related attribute used to determine the fallback locale.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-personalization-264-0-0-production-enus/a0333848-4ac6-4276-8ef1-c982634d78e0/images/icon_note.png)
    
    Note To pass a locale value directly in the decision request, configure it in your sitemap. For more information, see [Sitemap Implementation](https://developer.salesforce.com/docs/marketing/personalization/guide/sitemap-implementation.html). If a locale value is present in the decision request, the profile locale fallback isn't used.
8. Click **Save**.