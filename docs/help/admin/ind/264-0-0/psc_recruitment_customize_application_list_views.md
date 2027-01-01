---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d63248e0d8303cbe84e68219e66bedf434fdb1daadaa2872c60c0f39ffb67468
title: Customize the List Views on Applications Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_customize_application_list_views.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_customize_application_list_views.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b91b9b0bbfdff91bddfcda1f793b140c7f0e850036350ca1e163a16fb76d048b
description: Create list views for active and closed application forms. Update the Record List components on the My Applications page to use these list views. Disable list view actions and properties that aren’t useful to applicants.
products:
  - Public Sector
release: "264"
---
# Customize the List Views on Applications Page

Create list views for active and closed application forms. Update the Record List components on the My Applications page to use these list views. Disable list view actions and properties that aren’t useful to applicants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d109098e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109098e60 ">To create custom list views:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109098e60 ">
              <p>Read on the type of record included in the list</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create and
                Customize List Views</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109098e60 ">To customize and publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d109098e60 ">
              <p>Be a member of the site</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create and Set Up Experiences</p>
            </td>

          </tr>
        </tbody>
      </table>

## Create Application Form List Views

1. From the App Launcher, find and select **Talent Recruitment Management**.
2. From the app navigation menu, select **Application Forms**.
3. To create a list view, click ![The List View Controls icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/list_views_icon.png), and then click **New**.
4. Enter a name for the list view.
    
    For example, My Active Applications.
5. Under Who sees this list view, select **Share list view with groups of users**, and then select **All Customer Portal Users**.
6. Set up filters for the list view.
    1. Click ![The Filters icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/filters_icon.png).
    2. In Filter by Owner, select **My Application Forms**.
    3. Click **Add Filter**.
    4. In Field, select **Stage**. In Operator, select **not equal to**. In Value, select **Closed**.
    5. Save your changes.
7. Similarly, create a list view for closed applications. For example, My Closed Applications.
    
    Add a filter that checks if Stage equals Closed.

## Customize the Record List Components

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Click **Builder** for your career site.
3. Click the ![The List View Controls icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/list_views_icon.png) icon, and then select **My Applications**.
4. On the Active Applications tab, select the Record List component.
5. In the property editor, configure the properties as required.
    1. Select **My Active Applications** as the filter name.
    2. To prevent site users from changing the list view, deselect **Allow list pinning**.
    3. To prevent site users from editing records inline, deselect **Allow inline edit**.
    4. To hide list view controls, under Header Properties, deselect **Show list actions**.
    5. To hide charts and filters, deselect **Show charts button** and **Show filter button**.
    6. To hide charts and filters, deselect **Show charts button** and **Show filter button**.
    7. To show record information in the table format, in Show display options, select **Table Only**.
6. Similarly, customize the Record List components on the Closed Applications and Drafts tabs.
7. Preview your changes, and publish the site.