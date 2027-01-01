---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec7a3075d9e564db819f39a2eac1287ed8df8053ad4d55091eed38caec892d2f
title: Add a Page for Employment Offers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_add_employment_offers_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_add_employment_offers_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f553a9f40bcfea1498ce286cb9a91c7006646f42f1d997bb40eb6f081b0aab1d
description: In the Builder workspace, add a page to your career site. Drag the Record List component to the page and configure the component to show Employment Offer records.
products:
  - Public Sector
release: "264"
---
# Add a Page for Employment Offers

In the Builder workspace, add a page to your career site. Drag the Record List component to the page and configure the component to show Employment Offer records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d79961e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d79961e60 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d79961e60 ">
              <p dir="ltr">Be a member of the site AND have the Create and Set Up Experiences user
                permission</p>
              <p dir="ltr">OR</p>
              <p style="margin-bottom:0;" dir="ltr">Be a member of the site AND be an experience admin, publisher, or builder in
                that site</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Click **Builder** for your career site.
3. Click the ![The Pages icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/Pages_icon.png) icon, and then select **New Page**.
4. Select **Standard Page**.
5. Under Current Layouts, select **1 full-width column**, and then click **Next**.
6. Enter Employment Offers as the name, and then click **Create**.
    
    The URL and API name are automatically generated. Now, add Lightning components to the page.
7. Click ![The Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/components_icon.png), and then drag the **Record List** component to the content area of the canvas.
8. In the property editor for the Record List component, configure the properties as required.
    1. Select **All Employment Offers** as the filter name.
    2. To prevent site users from changing the list view, deselect **Allow list pinning**.
    3. To prevent site users from editing benefit assignment records, deselect **Allow inline edit**.
    4. To hide list view controls, under Header Properties, deselect **Show list actions**.
    5. To hide charts and filters, deselect **Show charts button** and **Show filter button**.
    6. To show record information in the table format, for Show display options, select **Table Only**.
9. Select the **Theme Navigation Menu** component.
10. In the property editor, click **Edit Default Navigation**.
11. Click **Add Menu Item**.
12. For the menu item, enter these details.
    1. Enter a name, such as Employment Offers.
    2. Select **Site Page** as the type.
    3. Select **Employment Offers** as the page.
    4. Save your changes.
13. Preview and publish the site.