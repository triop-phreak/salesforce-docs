---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3fae31e4a40127e498338f1069eded85a0ba1ee0d5855adaa4608b397d76fed2
title: Export a Product Report in Product Designer
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_export_a_product_report_in_product_designer_164974.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_export_a_product_report_in_product_designer_164974.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4284c5b65dc647a42b5e46eda2f2e7f1f5b33c735e42cd3941315869ffa04c95
description: To help with audits and product reviews, export a report of products with their properties and attributes. The report is saved as a .xslx file.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Export a Product Report in Product Designer

To help with audits and product reviews, export a report of products with their properties and attributes. The report is saved as a `.xslx` file.

Before You Begin

Run the [Install Datapack for Product Report](https://help.salesforce.com/s/articleView?id=ind.comms_install_datapack_for_product_report.htm&language=en_US). Run this job once. Running it again overwrites customized Omnistudio Data Mappers and Integration Procedures that are included for the product report.

The report is limited to 30 products, so you must use filters to limit the products. If you’ve more than 30 products filtered, no report is created. The report is created and downloaded to your computer as a file named `report.xslx`.

See [Export a Product Report in Product Designer](https://help.salesforce.com/s/articleView?id=ind.comms_t_export_a_product_report_in_product_designer_164974.htm&release=264.0.0&type=5 "To help with audits and product reviews, export a report of products with their properties and attributes. The report is saved as a .xslx file.") for a description of the reports.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

You can’t use the Search tool to limit the list of products to 30 or fewer. You must use filters.

![Serach tool to limit the list of products](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_prod_report_search.png)

1. In the Vlocity Product Designer, click the ![The down angle icon for the app navigation menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_nav_menu_icon_upc.png) button, and select **Products**.
2. Select a list view.
    
    The report includes only the products that are included in a filter. Products that don’t match the filter values aren’t exported.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)
    
    Note
    
    Selecting the checkboxes for products doesn’t change the products included in the report.
3. To create a view, click **Show Filters**, add filters to show specific products, and click **Save As**.
    
    ![Save As](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_filter_save_as.png)
4. Click **Generate Report**.
    
    The report generation time vary depending on the number of products, their attributes, and the Apex governance limits.
5. In the Select Report Options dialog box, choose the data to include in the export, and click **Generate**.
    
    - Product with Attributes — This report has two tabs: one that shows a list of products and another that shows attributes by product.
    - Products Only — This report has one tab that shows a list of products.

The Product Only report shows all the products and the Description, Product Code, Name, ID, Created Date, and Active columns for each.

![Products with Attributes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_prod_report_products_tab.png)

The Products with Attribute report shows two tabs:

- Products — Each product shows the Description, Product Code, Name, ID, Created Date, and Active columns.
- Attributes — The attributes are grouped by product and include the Product Code, Value, ParentID, Name, IsFilterable, IsCloneable, and Active columns.

![Master product for Comparision- Testing](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_prod_report_attributes_tab.png)

## Configure the Product Attributes Report

For the product attribute report in the Product Designer, you can modify integration procedures to set the columns, or fields, are used for the products and attributes.

Before You Begin

Run the [Install Datapack for Product Report](https://help.salesforce.com/s/articleView?id=ind.comms_install_datapack_for_product_report.htm&language=en_US). Run this job once. Running it again overwrites customized DataRaptors and Integration Procedures that are included for the product report.

The report includes a list of the products and all their attributes with default columns for each product and attribute. To change what columns are in the report, you can edit the UPC/ExtractProductInformation Vlocity integration procedure. While you can add or remove these columns, you can't select which attributes are reported.

![List of products and attributes](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_prod_report_columns.png)

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Report Changes

Monique doesn’t want the ParentID column in the report and wants to add the IsNotAssetizable and AttributeID fields as report columns.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Don’t remove the ProductCode column because it’s required to match products for the report.

1. Open the Vlocity Integration Procedures tab.
2. Expand and open the most recent version of UPC/ExtractProductInformation.
3. Click **Create Version**.
4. Expand the FilteredProductCondition block.
5. Expand and select the corresponding blocks for the type of report to modify.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d284078e338">
                      <p style="margin-bottom:0;">Report</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d284078e344">
                      <p style="margin-bottom:0;">Steps</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Report" class="slds-cell-wrap" style="vertical-align:top;" headers="d284078e338 ">
                      <p style="margin-bottom:0;">Products and attributes report</p>
                    </td>

                    <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d284078e344 ">
                      <ul>
                        <li>
                          <p>Expand the ProductsWithAttribute block.</p>
                        </li>

                        <li>
                          <p>Click FilteredProductExtractor.</p>
                        </li>

                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Report" class="slds-cell-wrap" style="vertical-align:top;" headers="d284078e338 ">
                      <p style="margin-bottom:0;">Products-only report</p>
                    </td>

                    <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d284078e344 ">
                      <ul>
                        <li>
                          <p>Expand the ProductsWithAttribute block.</p>
                        </li>

                        <li>
                          <p>Click FilteredProductsOnlyExtractor.</p>
                        </li>

                      </ul>
                    </td>

                  </tr>
                </tbody>
              </table>
6. In the Properties tab, click the link icon to open the associated DataRaptor page.
    
    - ExtractAllProductWithAttributes is for the products and attributes report.
    - ExtractAllProducts is for the products-only report.
7. On the DataRaptor page, click the Output tab, and change the mappings.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d284078e455">
                      <p style="margin-bottom:0;">Task</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d284078e461">
                      <p style="margin-bottom:0;">Steps</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d284078e455 ">
                      <p style="margin-bottom:0;">Add a report column</p>
                    </td>

                    <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d284078e461 ">
                      <ul>
                        <li>
                          <p>Click the <strong class="uicontrol">+</strong> icon to add a mapping, and select from the <strong class="uicontrol">Extract JSON Path</strong> list.</p>
                        </li>

                        <li>
                          <p>For the Output JSON Path, enter a value.</p>
                          <ul>
                            <li>
                              <p>For attributes, you must use the <kbd>attributes:</kbd> prefix, such as attributes:IsFilterable.</p>
                            </li>

                            <li>
                              <p>Product fields don’t require a prefix, such as active.</p>
                            </li>

                            <li>
                              <p>Use a descriptive name of your choice.</p>
                            </li>

                          </ul>

                          <div>
                            <a name="comms_t_configure_the_product_attributes_report_165052__uuid-60de3485-a4e8-9e10-1cc4-53e46f096cd6-en.png__d42e360948a1310"><!-- --></a><img id="comms_t_configure_the_product_attributes_report_165052__uuid-60de3485-a4e8-9e10-1cc4-53e46f096cd6-en.png__d42e360948a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_prod_report_raptor_new_attrib.png" alt="Highlighted fields for Extract JSON Path and Output JSON Path fields">
                          </div>
                        </li>

                        <li>
                          <p>Click the <strong class="uicontrol">Collapse</strong> button.</p>
                        </li>

                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d284078e455 ">
                      <p style="margin-bottom:0;">Remove a report column</p>
                    </td>

                    <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d284078e461 ">
                      <p>Click the <strong class="uicontrol">Delete</strong> icon.</p>
                      <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png" alt="Note"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span>
                            <p>Don’t remove the products:ProductCode extract JSON path because it’s required to match products for the report.</p>
                          </div>
                        </div>
                      </div>
                      <div>
                        <a name="comms_t_configure_the_product_attributes_report_165052__uuid-91af3b91-bc2e-7996-dc95-d00707bb0293-en.png__d42e360975a1310"><!-- --></a><img id="comms_t_configure_the_product_attributes_report_165052__uuid-91af3b91-bc2e-7996-dc95-d00707bb0293-en.png__d42e360975a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_prod_report_raptor_delete.png" alt="The Delete icon">
                      </div>
                    </td>

                  </tr>
                </tbody>
              </table>
8. In the Product Information Extractor tab, click **Save** and, if ready to use, **Activate Version**.

Future product attribute reports include the changes to the columns.