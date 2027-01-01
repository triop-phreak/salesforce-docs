---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cba6b9c0c56bb4fc5442d79dbaabf664aa602479c377f5134e5cf48abe35012e
title: Show License, Permit, Application, and Application Draft Records on Tabs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_use_pre_config_tabs_to_show_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_use_pre_config_tabs_to_show_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a8e69c2c3c3e14e55dcf8e478b4011adf7570bd4b37c7f31ad700a1712d4c20
description: Show constituents lists of their issued licenses and permits as well as their application records on your Experience Cloud site.
products:
  - Public Sector
release: "264"
---
# Show License, Permit, Application, and Application Draft Records on Tabs

Show constituents lists of their issued licenses and permits as well as their application records on your Experience Cloud site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d96699e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d96699e63 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d96699e63 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND an experience admin, publisher, or builder in that site</p>
            </td>

          </tr>
        </tbody>
      </table>

Customize the My Applications and Licenses page in the Licenses And Permits site template to include tabs that show constituents their issued licenses and permits, their submitted application records, and their draft applications.

The lists of license, permit, and application records on the site are based on list views in your org. Before you configure the record lists on your site, make sure that you have list views in your org that filter records by owner for the Business License, Business License Application, Individual Application, and Preliminary Application Reference objects. See [Create or Clone a List View in Lightning Experience](https://help.salesforce.com/s/articleView?id=xcloud.customviews_lex.htm&type=5&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note The My Applications and Licenses page is named View License and Permit Status in the site navigation menu.

1. In Experience Builder for your licenses and permits site, go to the **My Applications and Licenses** page.
2. Drag the **Tabs** component to the page.
3. Select the first tab and, in the properties panel, rename it My Licenses and Permits.
4. Drag the **Record List** component to the tab.
5. Specify the record list properties.
    1. For Object Name, select **Business License**.
    2. For Layout, select **Full**.
    3. For Filter Name, select **My Business Licenses**.
6. Select the second tab and rename it Business Applications.
7. Drag the **Record List** component to the tab.
8. Specify the record list properties.
    1. For Object Name, select **Business License Application**.
    2. To include the Application Status field in the list, for Layout, select **Full**.
    3. For Filter Name, select **My Business License Applications**.
9. Configure the third tab.
    1. Rename it Individual Applications.
    2. Add the **Record List** component to the tab.
    3. Select the **Full** layout and the **Individual Application** object.
    4. For Filter Name, select **My Individual Applications**.
10. Configure a fourth tab.
    1. Name it Draft Applications and Assessments.
    2. Add the **Record List** component to the tab.
    3. Select the **Full** layout and the **Preliminary Application Reference** object.
    4. For Filter Name, select **Draft Preliminary Application References**.
11. Preview your changes and publish them to the site when you're ready.

![The View the Status of a License or Permit page with the My Licenses and Permits tab selected](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_lp_site_my_apps_page.png)