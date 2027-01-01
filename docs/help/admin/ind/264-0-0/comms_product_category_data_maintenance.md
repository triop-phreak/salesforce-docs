---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 14929984b6583ab6aa4280f6f1b4ea8899b452af26b04b3719f2261e0fad75d5
title: Product Category Data Maintenance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_product_category_data_maintenance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_product_category_data_maintenance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8b596dd8d8ac89400c4707389d739aa266f6af1f57581de98f0ec53854419166
description: This job regenerates the Category Data JSON for all Product2 records.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Product Category Data Maintenance

This job regenerates the Category Data JSON for all Product2 records.

This job picks up unique product group keys and distributes these keys across batches. In each batch, the Category Data JSON is populated for all products linked to the given list of group keys. You can run this maintenance job at anytime to synchronize the category data JSON for all products in an org.

When catalog product relationships are deleted, category data is recomputed and refreshed for all affected products.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d193291e40">
              <p style="margin-bottom:0;">Applies to</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d193291e46">
              <p style="margin-bottom:0;">CME Summer '21 and later</p>
            </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d193291e40 ">
              <p style="margin-bottom:0;">Apex Name</p>
            </td>

            <td data-label="CME Summer '21 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d193291e46 ">
              <p style="margin-bottom:0;">ProductCategoryDataBatchJob</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d193291e40 ">
              <p style="margin-bottom:0;">Where to Run This Job</p>
            </td>

            <td data-label="CME Summer '21 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d193291e46 ">
              <p style="margin-bottom:0;">Maintenance Jobs in the Admin Console section in the Vlocity CMT
                Administration app.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d193291e40 ">
              <p style="margin-bottom:0;">Risks of Running This
                Job</p>
            </td>

            <td data-label="CME Summer '21 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d193291e46 ">
              <p style="margin-bottom:0;">Low</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d193291e40 ">
              <p style="margin-bottom:0;">When Not to Run This
                Job</p>
            </td>

            <td data-label="CME Summer '21 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d193291e46 ">
              <p style="margin-bottom:0;">N/A</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d193291e40 ">
              <p style="margin-bottom:0;">When to Run This Job</p>
            </td>

            <td data-label="CME Summer '21 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d193291e46 ">
              <ul>
                <li>
                  <p>Normally, category syncing happens automatically whenever a
                    product is associated or disassociated with a category. But there
                    might be special situations when triggers are disabled or bulk data
                    loads are performed. In those situations, this batch job can be run.
                  </p>
                </li>

                <li>
                  <p>If a product has multiple versions and one version is associated
                    with a catalog, the other existing versions aren't associated with the
                    catalog. To associate all existing versions with the catalog, run this
                    job. </p>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d193291e40 ">
              <p style="margin-bottom:0;">More Information</p>
            </td>

            <td data-label="CME Summer '21 and later" class="slds-cell-wrap" style="vertical-align:top;" headers="d193291e46 ">
              <p>When a new version of a product is created from an existing version,
                the category data field is cloned from the existing version to the new one
                with other fields. This ensures that the category data field stays updated
                across versions when new versions are created.</p>
              <p>A Catalog
                Product Relationship record represents the association between a catalog
                and a product (including all of its versions). If any product version is
                deleted, the catalog product relationship is not deleted because other
                versions may exist for the same product group key, and they are still be
                linked to the catalog.</p>
              <p style="margin-bottom:0;">The exception is if the product version
                that is directly linked to the catalog is deleted. This is the product ID
                that is referenced by the lookup field of the Catalog Product relation
                record. If this version is deleted, all the product information (including
                Global Group Key) is cleared from the Catalog Product Relationship record.
                In this special situation, the admin must re-associate the existing
                versions of the product with the catalog: re-associate any one of the
                existing versions with the catalog.</p>
            </td>

          </tr>
        </tbody>
      </table>