---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34bc2543694d9354b668a9b34742e84d4fa8511bd484cfee4099faafecb8ceb9
title: Setting Up the Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_setting_up_the_vlocity_product_designer_121625.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_setting_up_the_vlocity_product_designer_121625.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 58c406bb67b6cfb48f626f47ca194aa568737aa370faa7a4ec30ecbc931af7c6
description: Perform the following steps to ensure the Product Designer displays the correct page layout and compact layout.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Setting Up the Product Designer

Perform the following steps to ensure the Product Designer displays the correct page layout and compact layout.

1. Assign a Page Layout to the profile and record type:
    
    - Go to Setup → Object Manager → Product → Page Layouts → Page Layout Assignment.
    - Click Edit Assignment.
    - Assign the Product Console Layout to System Admin or other profiles for the Product and other record types.
    - Click Save.
2. Repeat the previous step to assign page layouts for:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d388442e76">
                  <p style="margin-bottom:0;">Label (from Object Manager)</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d388442e82">
                  <p style="margin-bottom:0;">Lightning Record Pages to select</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Label (from Object Manager)" class="slds-cell-wrap" style="vertical-align:top;" headers="d388442e76 ">
                  <p style="margin-bottom:0;">Catalog</p>
                </td>

                <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d388442e82 ">
                  <p style="margin-bottom:0;">Catalog Layout (Vlocity)</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Label (from Object Manager)" class="slds-cell-wrap" style="vertical-align:top;" headers="d388442e76 ">
                  <p style="margin-bottom:0;">Project</p>
                </td>

                <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d388442e82 ">
                  <p style="margin-bottom:0;">Project Layout</p>
                </td>

              </tr>
            </tbody>
          </table>
3. Set up the Compact Layouts (Highlights panel):
    
    - Click Setup.
    - Click Object Manager.
    - Click Product → Compact Layouts → Product Highlights.
    - Click Compact Layout Assignment.
    - Click Edit Assignment.
    - Assign the compact layout **Product Highlights** to the Product or other record types.
4. Assign the **Create New Product** and Generate Report buttons to the list view:
    
    - Go to Setup → Object Manager → Product → Search Layouts for Salesforce Classic → List View.
    - Click the associated drop-down for **List View** and click Edit. The Product List View page appears.
        
        ![Product List View page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/upc_assignbutton.png)
    - Under **Standard Buttons**, uncheck New \[CreateNewProduct\].
    - Under Available Buttons, select **Create New Product** and **Generate Report** and add them to the Selected Buttons list.
    - Click Save.
5. Ensure you can see the **Delete** button on the **Highlights** panel of the Products page:
    
    - Go to Setup → Object Manager → Product → Page Layouts → Product Console Layout.
    - If you see **Override the predefined actions** link under **Salesforce Mobile and Lightning Experience Actions**, then click **Remove all the existing actions**.
    - In the layout panel at the top, click Mobile and Lightning Actions.
    - Drag and drop the following Quick Actions from **Mobile & Lightning Actions** onto the **Salesforce Mobile and Lightning Experience Actions** section.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d388442e307">
                      <p style="margin-bottom:0;">Object Name</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d388442e313">
                      <p style="margin-bottom:0;">Page Layout</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d388442e319">
                      <p style="margin-bottom:0;">Quick Action Label (Action Name)</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d388442e325">
                      <p style="margin-bottom:0;">Comment</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d388442e307 ">
                      <p style="margin-bottom:0;">Product</p>
                    </td>

                    <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d388442e313 ">
                      <p style="margin-bottom:0;">Product Console Layout</p>
                    </td>

                    <td data-label="Quick Action Label (Action Name)" class="slds-cell-wrap" style="vertical-align:top;" headers="d388442e319 ">
                      <p>Delete (Product2.Product_Delete)</p>
                      <p style="margin-bottom:0;">Generate All
                        References (Product2.ProductDetailsReport)</p>
                    </td>

                    <td data-label="Comment" class="slds-cell-wrap" style="vertical-align:top;" headers="d388442e325 ">&nbsp;</td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d388442e307 ">&nbsp;</td>

                    <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d388442e313 ">&nbsp;</td>

                    <td data-label="Quick Action Label (Action Name)" class="slds-cell-wrap" style="vertical-align:top;" headers="d388442e319 ">
                      <p>New Version (Product2.New_Version)</p>
                      <p>Release
                        Product (Product2.Product_Release)</p>
                      <p style="margin-bottom:0;">Version History
                        (Product2.Version_History)</p>
                    </td>

                    <td data-label="Comment" class="slds-cell-wrap" style="vertical-align:top;" headers="d388442e325 ">
                      <p style="margin-bottom:0;">Add these Versioning-related buttons to the layout when
                        the Versioning
                        feature is enabled. These buttons do not need to be
                        exposed in non-versioning orgs.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
    - Click Save.
6. Define Folder Setup (required for attachments to work):
    
    - Switch to Classic view if you are in Lightning experience.
    - Click + to open the All Tabs page.
    - Click the Documents tab.
    - In the Document Folders section, click Create New Folder. The New Document Folder page appears.
    - In the Document Folder Label field, type ProductConsole (no spaces).
    - From the **Public Folder Access** dropdown, select Read/Write.
    - Click Save.
    - Switch back to Lightning mode.
7. Click Setup.
8. In the Quick Find field, type tabs.
9. Under **Custom Object Tabs**, click New.
10. Select the tab in question, for example, Vlocity Object or Object Type. The New Custom Object Tab appears.
11. Select a tab style.
12. Click Next.
13. For **Apply one tab visibility to all profiles**, select Default on.
14. Click Next. The Tabs page appears.
15. Click the associated checkbox for Product Console.
16. Click Save.
17. Click Setup.
18. In the **Quick Find** field, type App Manager.
19. From the search results, click App Manager. The Setup page for Lightning Experience App Manager appears.
20. On the row for the Vlocity Product Designer , click the arrow and select Edit. The Vlocity Product Designer app page appears.
21. From the **App Settings** panel, click Navigation Items.
22. Under the **Available Items** list, click the name of the tab, for example, Vlocity Object and Object types, then click the right arrow to add it to the **Selected Items** list.
23. Click Save. It may take a few moments for your changes to appear.
24. Repeat the above steps for the Vlocity Object and Object Types tab, Project tab, or any other tabs that do not appear.