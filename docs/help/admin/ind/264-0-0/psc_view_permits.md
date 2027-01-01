---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 41ce3cb8f4e2a1fc71e076ddba43d3d9259eb0f3210af57909ec55e5d7dc83fc
title: Show Permit Requirements on the Constituent Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_view_permits.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_view_permits.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c0d5530f30ecca38848259ae38f07151dca6661cfc8bd1fcecf2a180cd1d88c7
description: Show the permits that are required for a business type, including details about permit dependencies.
products:
  - Public Sector
release: "264"
---
# Show Permit Requirements on the Constituent Portal

Show the permits that are required for a business type, including details about permit dependencies.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d64214e61">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d64214e61 ">To customize or publish an Experience Cloud site:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d64214e61 ">
            <p>Be a member of the site AND Create and Set Up Experiences</p>
            <p>OR</p>
            <p style="margin-bottom:0;">Be a member of the site AND an experience admin, publisher, or builder in that
              site</p>
          </td>

        </tr>
      </tbody>
    </table>

The Permits page that's provided with the Licenses And Permits site template allows constituents to search for and see the licenses and permits that are required for different types of businesses. It includes the Permits component, which shows a list of all business regulatory authorization types and dependencies defined in your Public Sector org. No site configuration is required for the Permits page, although you can customize its title and description in the Rich Content Editor. To include the Permits component on another site page, drag it to that page from the Components panel.

![The Permits component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_lp_site_permit_page.png)

#### See Also

- [Show Required Permits for a Business Type](https://help.salesforce.com/s/articleView?id=ind.psc_admin_task_view_permitdependency.htm&release=264.0.0&type=5 "Show your users the licenses and permits, including dependencies, that are required for any type of business in Public Sector.")