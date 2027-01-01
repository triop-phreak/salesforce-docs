---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e201fef1b5e916af3779489b3a30cf5f80c93b3e6cd89db754c31a077b47873e
title: Configure the View Fee Payment History Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_configure_fee_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_configure_fee_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 307b5c2186731679927a40da68f891263bc8b67138d4996d37c376c2d0da65f9
description: Give constituents insight into the regulatory transaction fees associated with their applications and inspections.
products:
  - Public Sector
release: "264"
---
# Configure the View Fee Payment History Page

Give constituents insight into the regulatory transaction fees associated with their applications and inspections.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d17327e62">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17327e62 ">To access regulatory transaction fees:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17327e62 ">Public Sector Access</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17327e62 ">To create custom list views:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17327e62 ">Read on the type of record included in the list AND Create and Customize List
              Views</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d17327e62 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d17327e62 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND an experience admin, publisher, or builder in that site</p>
            </td>

          </tr>
        </tbody>
      </table>

Create a custom site page based on list views of regulatory transaction fees in your org. Public Sector Solutions includes an All Regulatory Transaction Fees list view; create additional list views of paid transaction fees and due transaction fees. Then, create a View Fee Payment History page on your licenses and permits site that uses all three list views to show constituents transaction information about fees associated with their applications and inspections.

## Create List Views for Regulatory Transaction Fees

First, create a list view of upcoming regulatory transaction fees that are due, and a list view of past fees that are paid.

1. From the App Launcher ( ![App Launcher icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/app_laucher_icon.png)), find and select **Regulatory Transaction Fees**.
2. Click ![List View Controls icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/list_views_icon.png), and then click **New**.
3. For List Name, enter Due Regulatory Transaction Fees, and then press Tab to autopopulate the list API name.
4. Save your changes.
    
    On the list view page, specify the fields to show in the view.
5. Click ![Filters icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/filters_icon.png).
    1. Click **Filter by Owner**, select **All regulatory transaction fees**, and then click **Done**.
    2. Click **Add Filter**. For Field, select **Status**, for Operator select **equals**, and for Value select **Due**. Then click **Done**.
    3. Save your work.
6. Create another list view that displays records of regulatory transaction fees that have been paid.
    1. Name the list Paid Regulatory Transaction Fees.
    2. For Filter by Owner, select **All regulatory transaction fees**.
    3. Add a filter, and for Field, select **Status**, for Operator select **equals**, and for Value select **Paid**.

## Create the View Fee Payment History Site Page

Now, create the site page that shows constituents the regulatory transaction fees based on the list views.

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **All Sites**.
2. Click **Builder** for your licenses and permits site.
3. Click ![Pages icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/Pages_icon.png), and then select **New Page**.
4. Select **Standard Page**, select **Flexible Layout**, and then click **Next**.
5. For Name, enter View Fee Payment History, and then click **Create**.
    
    The URL and API name are automatically generated.
    
    Now, add Lightning components to the page.
6. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/components_icon.png), and then drag the **Rich Content Editor** component to the canvas.
7. Click **Edit Content**.
8. Enter a page title and brief description. Format the text as desired. For example, for the title, enter View Fee Payment History in bold text. On a new line, enter the description View transactions grouped by their status, or view a list of all transactions. Click a transaction to see its details..
    
    ![Rich Content Editor](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/rich_content_editor.png)
9. Click ![Components icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/components_icon.png), and then drag the **Tabs** component to the canvas under the component with the title and description.
10. In the Tabs properties panel, rename Tab 1 Due, rename Tab 2 Paid, and rename Tab 3 All Transactions.
    
    ![Tabs component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/tabs.png)
    
    Next, add the regulatory transaction fee list views to the tabs.
11. Select the **Due** tab, and then drag the **Record List** component to the canvas.
12. In the Record List properties panel, for Object Name, select **Regulatory Transaction Fee**, and for Filter Name, select **Due Regulatory Transaction Fees**. Specify other options as desired.
    
    ![The Record List properties for Due Regulatory Transaction Fees](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/Record_list_component.png)
13. Select the **Paid** tab, and then drag the **Record List** component to the canvas.
14. In the Record List properties panel, for Object Name, select **Regulatory Transaction Fee**, and for Filter Name, select **Paid Regulatory Transaction Fees**. Specify other options as desired.
15. Select the **All Transactions** tab, and then drag the **Record List** component to the canvas.
16. In the Record List properties panel, for Object Name, select **Regulatory Transaction Fee**, and for Filter Name, select **All Regulatory Transaction Fees**. Specify other options as desired.
    
    Now that the page is configured, add it to the site navigation menu.
17. Select the **Theme Navigation Menu** component. In the properties panel, click **Edit Default Navigation**, and then click **Add Menu Item**.
18. Name the menu item View Fee Payment History. For Type, select **Site Page**, and for Page, select **View Fee Payment History**.
19. Specify other options based on your needs, drag to position your menu item as desired, and save your menu.
20. Preview the page, test your site navigation, and publish your changes when you’re ready.

#### See Also

- [Record List](https://help.salesforce.com/s/articleView?id=experience.rss_record_list_view.htm&type=5&language=en_US)