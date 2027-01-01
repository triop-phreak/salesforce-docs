---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 36a84603ba7883027c469bbddc89a7ece11ebecf361d5b7555a6fc23e1d5d20d
title: Set Up the Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_setting_up_the_vlocity_product_designer_122266.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_setting_up_the_vlocity_product_designer_122266.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: de5e961da2feee37841412ae9e9c0b03ed7115b980a02d1a270b4a2efea5bd49
description: Perform the following steps to ensure the Product Designer displays the correct page layout and compact layout.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Set Up the Product Designer

Perform the following steps to ensure the Product Designer displays the correct page layout and compact layout.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note To link a child product to a parent, you must first make sure both products are in the same pricebook.

1. Set up the Product Designer Lightning App:
    
    - From Setup, enter App Manager in the **Quick Find** box.
    - Click App Manager. The Lightning Experience App Manager page appears.
        
        ![Lightning Experience App Manager page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/vdp_lex_appmgr.png)
    - Scroll down and click Vlocity Product Designer. If you do not see Vlocity Product Designer, but instead see Vlocity Product Console, then continue with the following steps.
    - Click the arrow on the right, then click Edit. The App Details and Branding page appears.
    - If the name is Vlocity Product Console:
        
        - In the App Name field, update the Label to Vlocity Product Designer.
        - In the **Description** field, type Manage Product Configuration.
        - Click Save.
    - From the left panel, click User Profiles.
    - Ensure that your Administrator profile is active under the **Selected Profiles** list.
    - Click Save.
    - Click Back to return to the Lightning Experience App Manager.
2. Set up the Default Product Console Record Page:
    
    - Click Setup.
    - Click Object Manager.
    - In the Quick Find box, search for the Product object.
    - Click the **Product** object under the label column. The Product Object Details page appears.
    - From the panel on the left, select Lightning Record Pages.
    - Click Default Product Console Record Page.
    - Click View or Edit, whichever is available.
    - Click Activation.
    - Click APP, RECORD TYPE AND PROFILE.
    - Click Assign to App, Record Types and Profile. This button only appears when you first access the page. Once you assign the record to a profile, you no longer see this button.
        
        ![Default Product Console Record Page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/upc_npc_activation.png)
        
        The Select Apps dialog appears.
    - Check Vlocity Product Designer, then click Next.
    - Select the Form Factor, such as **Desktop**, then click Next.
    - Select the Product record type to display the Default Product Console Record Page record page, then click Next.
    - Check the System Administrator profile for which you would like to provide access to the Vlocity Product Designer, then click Next.
    - Review the app, record type, profile, and form factor combinations that will display the "Default Product Console Record Page" record page.
    - Click Save.
    - Repeat steps _b_ to _q_ for the remaining objects.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132125e295">
                      <p style="margin-bottom:0;">Label from Object Manager</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132125e301">
                      <p style="margin-bottom:0;">Lightning Record Pages to select</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132125e307">
                      <p style="margin-bottom:0;">Record Type</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e295 ">
                      <p style="margin-bottom:0;">Vlocity Attribute</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e301 ">
                      <p style="margin-bottom:0;">VlocityAttributeRecordPage</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e307 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e295 ">
                      <p style="margin-bottom:0;">Vlocity Object or Object Type</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e301 ">
                      <p style="margin-bottom:0;">DefaultObjectClassRecordPage</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e307 ">
                      <p style="margin-bottom:0;">Object</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e295 ">
                      <p style="margin-bottom:0;">Vlocity Attribute Category</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e301 ">
                      <p style="margin-bottom:0;">Vlocity Attribute Category Record Page (Product
                        Console)</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e307 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e295 ">
                      <p style="margin-bottom:0;">Vlocity Picklist</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e301 ">
                      <p style="margin-bottom:0;">Vlocity Picklist Record Page</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e307 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e295 ">
                      <p style="margin-bottom:0;">Offer Migration Plan</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e301 ">
                      <p style="margin-bottom:0;">OfferMigrationPlanRecordPage</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e307 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e295 ">
                      <p style="margin-bottom:0;">Catalog</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e301 ">
                      <p style="margin-bottom:0;">CatalogRecordPage</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e307 ">
                      <p style="margin-bottom:0;">Master</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Label from Object Manager" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e295 ">
                      <p style="margin-bottom:0;">Project</p>
                    </td>

                    <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e301 ">
                      <p style="margin-bottom:0;">Vlocity Project Layout</p>
                    </td>

                    <td data-label="Record Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e307 ">
                      <p style="margin-bottom:0;">Vlocity EPC Work Sets Page</p>
                    </td>

                  </tr>
                </tbody>
              </table>
3. Assign a Page Layout to the profile and record type:
    
    - Go to Setup → Object Manager → Product → Page Layouts → Page Layout Assignment.
    - Click Edit Assignment.
    - Assign the Product Console Layout to System Admin or other profiles for the Product and other record types.
    - Click Save.
4. Repeat the previous step to assign page layouts for:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132125e525">
                  <p style="margin-bottom:0;">Label (from Object Manager)</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132125e531">
                  <p style="margin-bottom:0;">Lightning Record Pages to select</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Label (from Object Manager)" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e525 ">
                  <p style="margin-bottom:0;">Vlocity Attribute</p>
                </td>

                <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e531 ">
                  <p style="margin-bottom:0;">Vlocity Attribute Detail Layout</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Label (from Object Manager)" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e525 ">
                  <p style="margin-bottom:0;">Vlocity Attribute Category</p>
                </td>

                <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e531 ">
                  <p style="margin-bottom:0;">AttrCategory_ProductConsole Layout</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Label (from Object Manager)" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e525 ">
                  <p style="margin-bottom:0;">Vlocity Picklist</p>
                </td>

                <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e531 ">
                  <p style="margin-bottom:0;">VlocityPCPicklistLayout</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Label (from Object Manager)" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e525 ">
                  <p style="margin-bottom:0;">Offer Migration Plan</p>
                </td>

                <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e531 ">
                  <p style="margin-bottom:0;">Vlocity Offer Migration Plan Layout</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Label (from Object Manager)" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e525 ">
                  <p style="margin-bottom:0;">Catalog</p>
                </td>

                <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e531 ">
                  <p style="margin-bottom:0;">Catalog Layout(Vlocity)</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Label (from Object Manager)" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e525 ">
                  <p style="margin-bottom:0;">Vlocity Object or Object Type</p>
                </td>

                <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e531 ">
                  <p style="margin-bottom:0;">Vlocity_EPC_Object_Class_Layout</p>
                </td>

              </tr>
              <tr class="">
                <td data-label="Label (from Object Manager)" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e525 ">
                  <p style="margin-bottom:0;">Project</p>
                </td>

                <td data-label="Lightning Record Pages to select" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e531 ">
                  <p style="margin-bottom:0;">Project Layout</p>
                </td>

              </tr>
            </tbody>
          </table>
5. Edit the layout:
    
    - Click Setup.
    - In the **Quick Find** field, type Object Manager.
    - Click Object Manager from the search results. The Object Manager page appears.
    - Click Product.
    - In the left navigation panel, click Page Layouts. The Page Layouts form appears.
    - Click Product Console Layout. The layout editor appears.
    - Click Related Lists.
    - Add Orchestration Scenarios, Decomposition Relations (Source), and Decomposition Relations (Destination) to the Product Console layout.
    - Repeat steps 5a to 5f for **Vlocity Object or Object Type (Vlocity\_EPC\_Object\_Class\_Layout)** to remove all the action buttons. Make sure to remove the **Edit** button. Editing is not supported through the Salesforce edit popup.
6. Set up the Compact Layouts (Highlights panel):
    
    - Click Setup.
    - Click Object Manager.
    - Click Product → Compact Layouts → Product Highlights.
    - Click Compact Layout Assignment.
    - Click Edit Assignment.
    - Assign the compact layout **Product Highlights** to the Product or other record types.
7. Ensure the **Vlocity Picklist** (**compact layout**) is assigned to Vlocity EPC Picklist Highlights:
    
    - Click Setup.
    - Click Object Manager.
    - Click Vlocity Picklist → Compact Layouts → Vlocity EPC Picklist Highlights.
    - Click Compact Layout Assignment.
    - Click Edit Assignment.
    - Select the compact layout to use when this object's records appear as list items in the mobile app.
8. Assign the **Create New Product** and Generate Report buttons to the list view:
    
    - Go to Setup → Object Manager → Product → Search Layouts for Salesforce Classic → List View.
    - Click the associated drop-down for **List View** and click Edit. The Product List View page appears.
        
        ![Product List View page](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/upc_assignbutton.png)
    - Under **Standard Buttons**, uncheck New \[CreateNewProduct\].
    - Under Available Buttons, select Create New Product and Generate Report and add them to the Selected Buttons list.
    - Click Save.
9. Ensure you can see the **Delete** button on the **Highlights** panel of the Products and Vlocity Picklist record pages:
    
    - Go to Setup → Object Manager → Product → Page Layouts → Product Console Layout.
    - If you see **Override the predefined actions** link under **Salesforce Mobile and Lightning Experience Actions**, then click **Remove all the existing actions**.
    - In the layout panel at the top, click Mobile and Lightning Actions.
    - Drag and drop the following Quick Actions from **Mobile & Lightning Actions** onto the **Salesforce Mobile and Lightning Experience Actions** section.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132125e964">
                      <p style="margin-bottom:0;">Object Name</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132125e970">
                      <p style="margin-bottom:0;">Page Layout</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132125e976">
                      <p style="margin-bottom:0;">Quick Action Label (Action Name)</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132125e982">
                      <p style="margin-bottom:0;">Comment</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e964 ">
                      <p style="margin-bottom:0;">Product</p>
                    </td>

                    <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e970 ">
                      <p style="margin-bottom:0;">Product Console Layout</p>
                    </td>

                    <td data-label="Quick Action Label (Action Name)" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e976 ">
                      <p>Delete (Product2.Product_Delete)</p>
                      <p style="margin-bottom:0;">Generate All References
                        (Product2.ProductDetailsReport)</p>
                    </td>

                    <td data-label="Comment" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e982 "> </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e964 "> </td>

                    <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e970 "> </td>

                    <td data-label="Quick Action Label (Action Name)" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e976 ">
                      <p>New Version (Product2.New_Version)</p>
                      <p>Release Product (Product2.Product_Release)</p>
                      <p style="margin-bottom:0;">Version History (Product2.Version_History)</p>
                    </td>

                    <td data-label="Comment" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e982 ">
                      <p style="margin-bottom:0;">Add these Versioning-related buttons to the
                        layout when versioning is enabled. These buttons
                        do not need to be exposed in non-versioning
                        orgs.</p>
                    </td>

                  </tr>
                </tbody>
              </table>
    - Click Save.
    
    For Vlocity Picklist, follow the above steps with the appropriate Page Layout and action as indicated below:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132125e1072">
                  <p style="margin-bottom:0;">Object Name</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132125e1078">
                  <p style="margin-bottom:0;">Page Layout</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132125e1084">
                  <p style="margin-bottom:0;">Action Label (action name)</p>
                </th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d132125e1090">
                  <p style="margin-bottom:0;">Comments</p>
                </th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e1072 ">
                  <p style="margin-bottom:0;">Vlocity Picklist</p>
                </td>

                <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e1078 ">
                  <p style="margin-bottom:0;">VlocityPCPicklistLayout</p>
                </td>

                <td data-label="Action Label (action name)" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e1084 ">
                  <p style="margin-bottom:0;">Delete (Picklist__c.Picklist_Delete)</p>
                </td>

                <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e1090 "> </td>

              </tr>
              <tr class="">
                <td data-label="Object Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e1072 "> </td>

                <td data-label="Page Layout" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e1078 "> </td>

                <td data-label="Action Label (action name)" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e1084 ">
                  <p>New Version (Picklist__c.New_Version)</p>
                  <p>Version History (Picklist__c.Version_History)</p>
                  <p style="margin-bottom:0;">Release Picklist (Picklist__c.Release)</p>
                </td>

                <td data-label="Comments" class="slds-cell-wrap" style="vertical-align:top;" headers="d132125e1090 ">
                  <p style="margin-bottom:0;">Add these Versioning-related buttons to the layout when
                    versioning is enabled. These buttons do not need to be
                    exposed in non-versioning orgs.</p>
                </td>

              </tr>
            </tbody>
          </table>
10. Define Folder Setup (required for attachments to work):
    
    - Switch to Classic view if you are in Lightning experience.
    - Click + to open the All Tabs page.
    - Click the Documents tab.
    - In the Document Folders section, click Create New Folder. The New Document Folder page appears.
    - In the Document Folder Label field, type ProductConsole (no spaces).
    - From the **Public Folder Access** dropdown, select Read/Write.
    - Click Save.
    - Switch back to Lightning mode.
11. Set up Cross-Origin Resource Sharing (CORS):
    
    - Click Setup.
    - In the **Quick Find** field, type CORS.
    - Click CORS from the search results. The CORS page appears.
    - Click New to render an allowlist page.
    - Go to **My Domain** and take the domain name from the **My Domain Settings** section.
        
        For example, if the domain URL is `product-designer.my.salesforce.com`, then set the CORS URL to `https://product-designer--vlocity-cmt.visualforce.com`.
    - In the **Origin URL Pattern** field, set the CORS URL as:
        
        `https://<domain-name>--vlocity-cmt.visualforce.com`.
    - Click Save.
12. Reorder the picklist values:
    
    - Click Setup.
    - Click Object Manager.
    - Find and click Vlocity Attachment.
    - In the panel on the left, click Fields & Relationships.
    - Click Content Type.
    - In the Values section, click Reorder. The **Picklist Edit** for **Content Type** page appears.
    - Click the checkbox for **Display values alphabetically, not in the order entered**.
    - Click Save.
13. Click Setup.
14. In the Quick Find field, type tabs.
15. Under **Custom Object Tabs**, click New.
16. Select the tab in question, for example, Vlocity Object or Object Type. The New Custom Object Tab appears.
17. Select a tab style.
18. Click Next.
19. For **Apply one tab visibility to all profiles**, select Default on.
20. Click Next. The Tabs page appears.
21. Click the associated checkbox for Product Console.
22. Click Save.
23. Click Setup.
24. In the **Quick Find** field, type App Manager.
25. From the search results, click App Manager. The Setup page for Lightning Experience App Manager appears.
26. On the row for the Vlocity Product Designer, click the arrow and select Edit. The Vlocity Product Designer app page appears.
27. From the **App Settings** panel, click Navigation Items.
28. Under the **Available Items** list, click the name of the tab, for example, Vlocity Object and Object types, then click the right arrow to add it to the **Selected Items** list.
29. Click Save. It may take a few moments for your changes to appear.
30. Repeat the above steps for the Vlocity Object and Object Types tab, Project tab, or any other tabs that do not appear.