---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3590044260aebf933d5c5a1765113690413b3ff816d623d30601de7728efd3f0
title: Export a Product Version Report
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_export_a_product_version_report.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_export_a_product_version_report.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8af1d140489845c12516699cb7b8469e121daf5ea081f012168e56c93244f15c
description: You can create a PDF report that lists all the related objects for a specific version of a product specification or offer. The newer version clones or inherits these related objects. Use this report to review and approve changes for new versions.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Export a Product Version Report

You can create a PDF report that lists all the related objects for a specific version of a product specification or offer. The newer version clones or inherits these related objects. Use this report to review and approve changes for new versions.

Before You Begin

Verify that the UPC/Extract Integration Procedures are installed. If not, run the [Install Datapack for Product Report](https://help.salesforce.com/s/articleView?id=ind.comms_install_datapack_for_product_report.htm&type=5&language=en_US) job.

The report is available only for products with **Specification Type** set to Offer or Product. It's not available when the **Specification Type** field is Service, Resource, or undefined.

1. From the Vlocity Product Designer, click the ![The down angle icon for the app navigation menu](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_nav_menu_icon_upc.png) button, and select **Products**.
2. Open a product or offer from the list.
3. Click the arrow and select **Generate All References**.
    
    ![Generate All Reference menu item](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_version_report_generate.png)

You receive an email with the attached PDF report.

If a section has no data, then that section isn't in the report. For example, if an offer has no attachments or discounts, the Attachments and Discounts sections aren’t included in the report.

![Example of a version report](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_version_report_pdf.png)

See Also:

- [Versioning and EPC Entities](https://help.salesforce.com/s/articleView?id=ind.comms_versioning_and_epc_entities.htm&language=en_US)
- [View Version History and Compare Versions](https://help.salesforce.com/s/articleView?id=ind.comms_view_version_history_and_compare_versions.htm&language=en_US)
- [Create New Versions of Products](https://help.salesforce.com/s/articleView?id=ind.comms_create_new_versions_of_products.htm&language=en_US)

## Configure the Product Version Report

For the product version report in the Product Designer, you can modify integration procedures to set the columns, or fields, that are included in the PDF report.

Before You Begin

Verify that the UPC/Extract Integration Procedures are installed. If not, run the [Install Datapack for Product Report](https://help.salesforce.com/s/articleView?id=ind.comms_install_datapack_for_product_report.htm&type=5&language=en_US) job.

The report includes a list of the related objects for a specific version of a product specification or offering. The report sections can’t change, but you can modify the columns that appear in each section and their names in the report.

To change what columns are in the report, you can edit the UPC/ExtractProductInformation Vlocity integration procedure. While you can add or remove these columns, you can't select which attributes are reported.

For each section (or sometimes two sections), an integration procedure defines the data to retrieve. You can modify the output for the Omnistudio Data Mapper associated with the integration procedure.

![example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

example

Report Changes

Monique doesn’t want the ParentID column in the report and wants to add the IsNotAssetizable and AttributeID fields as report columns.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

Don’t remove the ProductCode column because it’s required to match products for the report.

1. Open the Vlocity Integration Procedures tab.
2. Expand the UPC/Extract integration procedure that corresponds to the section that you want to modify, and open the most recent version.
3. Click **Create Version**.
4. Click the Extractor block.
    
    The exact name varies depending on the data that's extracted.
    
    In the example, Monique selects the ProductAttributeExtractor block.
5. In the Properties tab, click the link icon to open the associated Data Mapper page.
    
    In the example, Monique opens the ExtractProductAttributes Data Mapper.
6. On the Data Mapper page, click the Output tab, and change the mappings.
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d287789e267">
                      <p style="margin-bottom:0;">Task</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d287789e273">
                      <p style="margin-bottom:0;">Steps</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d287789e267 ">
                      <p style="margin-bottom:0;">To add a report column</p>
                    </td>

                    <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d287789e273 ">
                      <ul>
                        <li>
                          <p>Click the <strong class="uicontrol">+</strong> icon to add a mapping, and select from the <strong class="uicontrol">Extract JSON Path</strong> list.</p>
                        </li>

                        <li>
                          <p>For the Output JSON Path, enter a value.</p>
                          <ul>
                            <li>
                              <p>For attributes, you must use the <kbd>attributes:</kbd> prefix, such as <code>attributes:IsFilterable</code>.</p>
                            </li>

                            <li>
                              <p>Product fields don’t require a prefix, such as active.</p>
                            </li>

                            <li>
                              <p>Use a descriptive name of your choice.</p>
                            </li>

                          </ul>

                          <div>
                            <a name="comms_configure_the_product_version_report__uuid-60de3485-a4e8-9e10-1cc4-53e46f096cd6-en.png__d42e354617a1310"><!-- --></a><img id="comms_configure_the_product_version_report__uuid-60de3485-a4e8-9e10-1cc4-53e46f096cd6-en.png__d42e354617a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_prod_report_raptor_new_attrib.png" alt="Highlighted fields for Extract JSON Path and Output JSON Path fields">
                          </div>
                        </li>

                        <li>
                          <p>Click the <strong class="uicontrol">Collapse</strong> button.</p>
                        </li>

                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d287789e267 ">
                      <p style="margin-bottom:0;">To remove a report column</p>
                    </td>

                    <td data-label="Steps" class="slds-cell-wrap" style="vertical-align:top;" headers="d287789e273 ">
                      <p>Click the <strong class="uicontrol">Delete</strong> icon.</p>
                      <div>
                        <a name="comms_configure_the_product_version_report__uuid-91af3b91-bc2e-7996-dc95-d00707bb0293-en.png__d42e354639a1310"><!-- --></a><img id="comms_configure_the_product_version_report__uuid-91af3b91-bc2e-7996-dc95-d00707bb0293-en.png__d42e354639a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_prod_report_raptor_delete.png" alt="The Delete icon">
                      </div>
                      <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                        <div class="slds-media slds-media_responsive">
                          <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-warning"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_important.png" alt="Important"></span></div>
                          <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Important</span>
                            <p>Don’t delete or modify the JSON paths named for the section (such as the <code>attributes</code> or <code>pricingAdjustments</code> prefix, the <code>fieldsMetadata</code> path, or the <code>response</code> path. These are required keys for the Data Mapper to match and extract data for the report.</p>
                            <div>
                              <a name="comms_configure_the_product_version_report__uuid-140fd956-7c81-5623-2ed4-e3bb6bab152a-en.png__d42e354659a1310"><!-- --></a><img id="comms_configure_the_product_version_report__uuid-140fd956-7c81-5623-2ed4-e3bb6bab152a-en.png__d42e354659a1310" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/resources-product/images/epc_version_report_output_required.png" alt="Highlighted paths that shouldn't be deleted: the ​attributes​ or ​pricingAdjustments​ prefix, the ​fieldsMetadata​ path, or the ​response​​ path.">
                            </div>
                          </div>
                        </div>
                      </div>
                    </td>

                  </tr>
                </tbody>
              </table>
7. In the Product Information Extractor tab, click **Save** and, if ready to use, **Activate Version**.

Future product version reports include the changes to the columns.

See Also:

- [Export a Product Version Report](https://help.salesforce.com/s/articleView?id=ind.comms_export_a_product_version_report.htm&language=en_US)