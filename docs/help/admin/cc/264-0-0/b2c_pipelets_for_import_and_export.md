---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aa8ca3b79d106e403c2e52765f4e3deb72dc3dc08a5bc85662d3ebcec8d10f44
title: Pipelets for Import and Export in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_pipelets_for_import_and_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_pipelets_for_import_and_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b6b621759a220201be158dda3fe5ac1915bd2a6fd30f7e91a35842c9465e7970
description: Use pipelets to import and export automatically within an application.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Pipelets for Import and Export in B2C Commerce

Use pipelets to import and export automatically within an application.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d85819e39">Pipelet</th>
            <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d85819e42">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ExportCatalog</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Exports selective information in the specified Catalog.
              This pipelet offers granular control over the information that the
              <em>ExportXXX</em> input parameters export. Use it also to export a
              specific list of categories or products.
            </td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ExportContent</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Exports the specified Folders in the specified content
              Library.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ExportCoupons</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Exports the specified Coupons.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ExportCustomers</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Exports the customer Profiles contained in
              Customers.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ExportCustomObjects</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Exports the specified CustomObjects.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ExportGiftCertificates</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Exports Gift Certificates.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ExportMetadata</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Exports the system metadata according to the input
              parameters.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ExportOrders</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">
              <p>Exports the specified Orders, with optional encryption of payment
                information (credit card or bank account). B2C Commerce exports masked
                versions if there’s no new encryption information. B2C Commerce marks
                orders as <em>exported</em> during execution.</p>
              <p style="margin-bottom:0;">The <em>UpdateExportStatus</em> (boolean) input parameter enables you to
                specify how the order export status and on-order inventory are handled.
                When you use this pipelet to export orders, enable this parameter to
                update the Order Export status and the inventory.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ExportPriceBooks</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Exports the specified price books.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ExportShippingMethods</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Exports the specified ShippingMethods.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ExportSourceCodes</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Exports the specified SourcCodeGroups.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ExportStores</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Exports the specified Stores.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ExportTaxTable</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Exports all tax classes, tax jurisdictions, and tax rates
              of the current site.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ImportCatalog</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">
              <p style="margin-bottom:0;">Imports the catalog data specified by ImportFile into the system in the
                specified mode.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ImportContent</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Imports the data specified by ImportFile into the specified
              Library in the specified mode.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ImportCustomers</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Imports the customers contained in ImportFile in the
              specified mode.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ImportCustomObjects</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Imports the custom object data contained in ImportFile in
              the specified mode.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ImportGiftCertificates</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Imports the gift certificates contained in ImportFile in
              the specified mode.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ImportInventoryList</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Imports the inventory lists contained in ImportFile in the
              specified mode.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ImportPriceBooks</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Imports the price data contained in ImportFile in the
              specified mode.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ImportShippingMethods</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Imports the shipping methods contained in ImportFile in the
              specified mode.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ImportSourceCodes</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Imports the source code groups contained in ImportFile in
              the specified mode.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ImportStores</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Imports the stores contained in ImportFile in the specified
              mode.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ImportTaxTable</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">Imports the tax classes, tax jurisdictions, and tax rates
              contained in ImportFile in the specified mode.</td>

          </tr>
          <tr class="">
            <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e39 ">ValidateXMLFile</td>

            <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d85819e42 ">
              <p>Validates the given XML file against the given xsd schema definition and
                returns a status reporting the results of the validation.</p>
              <ul class="tablelistbullet">
                <li class="tablelistbullet">If the validation operation executes
                  with no process error, regardless of whether the XML file is valid,
                  the pipelet returns next.</li>

                <li class="tablelistbullet">If the given XML file or xsd schema
                  file doesn’t exist in the given path, the pipelet exits in a pipelet
                  error.</li>

                <li class="tablelistbullet">The status contains the status of the
                  validation.</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

The _Status_ output property represents the result of any B2C Commerce import operations (via a pipelet). The pipelet returns to the error connector if a process error occurs when executing the import. A process error prevents or interrupts the basic execution of the import. An example of a process error is when the specified import file doesn't exist on the file system. We recommend that client code consults Status object details to determine if there were any problems importing the individual data within the import file.