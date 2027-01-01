---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d72d4239467653cff3fbe9171bf0a36862427281807b44bd83949485c8e1c34
title: Show Required Permits for a Business Type
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_task_view_permitdependency.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_task_view_permitdependency.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3d59c003a2fd6e8020a0b40ce51c13c4d05ba8e04141116cac33d02cbbacbf98
description: Show your users the licenses and permits, including dependencies, that are required for any type of business in Public Sector.
products:
  - Public Sector
release: "264"
---
# Show Required Permits for a Business Type

Show your users the licenses and permits, including dependencies, that are required for any type of business in Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d41685e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41685e60 ">To view business types and regulatory authorization types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41685e60 ">Public Sector Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d41685e60 ">To edit Lightning pages in Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d41685e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

To show compliance officers, inspectors, and other Public Sector users a list of the licenses and permits required for a business type, add the Permit Lightning web component to the business type page layout.

1. From the App Launcher, find and select **Business Types**.
2. Select a record.
3. Click ![Setup icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/setup_icon.png), and then select **Edit Page**.
4. Drag the **Permits** component to the page canvas.
5. Save and activate the page.

The component shows a list of all the permits that are required for the business type. Users can search for a specific license or permit and then select it to see its details.

![The Permits tab, which shows permits required for the business type Beauty Salon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_business_type_permits.png)

The Permits component is included on the Permits page in the Licenses And Permits Experience Cloud site template. Constituents can use the component to search for the list of required permits, and their dependencies, for any business type.

#### See Also

- [Show Permit Requirements on the Constituent Portal](https://help.salesforce.com/s/articleView?id=ind.psc_view_permits.htm&release=264.0.0&type=5 "Show the permits that are required for a business type, including details about permit dependencies.")