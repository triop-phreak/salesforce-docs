---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 95689f4cbb65f2274488764dd5cc1488484ccba2ad03334fea688f71646ec3a0
title: Print Documents on Bluetooth Thermal Printers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_bluetooth_thermal_printer_support.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_bluetooth_thermal_printer_support.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 360f7b1a1c847687d5a4bdd3cd264bb6da036f6dd91594f5595ef9bf6b23c6d9
description: Design a print layout for invoices or payment receipts in the customization layer. When sales reps connect their mobile device to a Bluetooth thermal printer during field visits, they can print physical documents from their Consumer Goods Cloud (CG Cloud) mobile app. The app supports only text-based printing of PDF invoices on 3-inch Bluetooth thermal printers with ESC/POS raster protocol support.
products:
  - Consumer Goods
release: "264"
---
# Print Documents on Bluetooth Thermal Printers

Design a print layout for invoices or payment receipts in the customization layer. When sales reps connect their mobile device to a Bluetooth thermal printer during field visits, they can print physical documents from their Consumer Goods Cloud (CG Cloud) mobile app. The app supports only text-based printing of PDF invoices on 3-inch Bluetooth thermal printers with ESC/POS raster protocol support.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience </p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
              <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled
            </p>
          </td>

        </tr>
      </tbody>
    </table>

You can activate this feature by turning on the **Bluetooth Thermal Printer** setting in Sync Settings for either all or specific users. To show the print menu button on the CG Cloud mobile app, in the report layout of your print layout contract, ensure that the page height is set to `auto`. For example, `<ReportLayout pageSize="[216, auto]">`. See [Sample Print Layout for 3-inch Endless Paper Print on Bluetooth Thermal Printer](https://help.salesforce.com/s/articleView?language=en_US&id=cg_reference_admin_thermal_printer_printlayout_sample_definition.htm) for details.

Starting Spring ‘26, 3-inch PDFs automatically split into multiple pages on the preview page to improve readability. The preview uses A4 page height (842 points) to split content across multiple pages. This change is specific to PDF preview functionality, the actual Bluetooth thermal printing remains unchanged. Prior to Spring ‘26, all content appeared on a single PDF preview page when the PDF height was set to 'auto' for 3-inch thermal printers.

- **[Considerations and Guidelines for Bluetooth Thermal Printer and Print Layout Setup](https://help.salesforce.com/s/articleView?id=ind.cg_concept_bluetooth_thermal_printer_considerations_limitations.htm&release=264.0.0&type=5)**  
    Learn about the resolution requirements and printer configuration support before setting up a Bluetooth Thermal Printer and what guidelines apply when defining the print layout for documents in Consumer Goods Cloud (CG Cloud) mobile app. For example, the print action skips certain special characters and text types. In print layout, each table has one table row as a table header with a specified width in percentage value.
- **[Set Up Bluetooth Thermal Printer for the Consumer Goods Offline Mobile App](https://help.salesforce.com/s/articleView?id=ind.cg_task_admin_bluetooth_thermal_printer_setup.htm&release=264.0.0&type=5)**  
    Configure a custom print layout suitable for 3-inch endless paper print on Bluetooth thermal printers in Visual Studio Code based Modeler and deploy the configuration to your Consumer Goods Cloud (CG Cloud) mobile app users.
- **[Sample Print Layout for 3-inch Endless Paper Print on Bluetooth Thermal Printer](https://help.salesforce.com/s/articleView?id=ind.cg_reference_admin_thermal_printer_printlayout_sample_definition.htm&release=264.0.0&type=5)**  
    This sample print configuration defines a layout for a Direct Credit Order PDF.