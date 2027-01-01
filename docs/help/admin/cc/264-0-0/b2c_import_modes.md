---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cc6ecc9e19e950bd2cdafc27c8bc4e08ac1563880ca11c4d340145704df51263
title: Import Modes in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_import_modes.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_import_modes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0d5035ecfccd412546a26d482be4da826c883fd89883fb429051beda5738e56b
description: The import mode defines how B2C Commerce interprets every object in an import feed. Import modes apply to all B2C Commerce schema import files.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import Modes in B2C Commerce

The import mode defines how B2C Commerce interprets every object in an import feed. Import modes apply to all B2C Commerce schema import files.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

This table describes how each import mode works in general. Some object types don’t support every mode, and some handle modes differently. For details, see the import and export topic for that object type, such as Catalog Object Import/Export.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d112166e45">Mode</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d112166e48">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Mode" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d112166e45 ">MERGE</td>

          <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d112166e48 ">
            <p>MERGE mode creates an object if it doesn't exist and then updates it, as in
              UPDATE mode.</p>
            <p style="margin-bottom:0;">When MERGE mode creates an object, some attributes get preset
              default values.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Mode" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d112166e45 ">UPDATE</td>

          <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d112166e48 ">
            <p>UPDATE mode modifies an existing object. If the object
              doesn't exist, UPDATE mode doesn't create it.</p>
            <ul class="tablelistbullet">
              <li class="tablelistbullet">UPDATE mode updates the
                attributes that are in the feed.</li>

              <li class="tablelistbullet">UPDATE mode leaves
                attributes that aren't in the feed unchanged.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Mode" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d112166e45 ">REPLACE</td>

          <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d112166e48 ">
            <p>REPLACE mode recreates an object with the data provided in the feed. If the
              object doesn't exist, REPLACE mode creates it. The import removes existing attributes not
              provided in the feed.</p>
            <p style="margin-bottom:0;">Technically, REPLACE mode equals a DELETE followed by a MERGE.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Mode" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d112166e45 ">DELETE</td>

          <td data-label="Description" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d112166e48 ">DELETE mode removes an object from the database. Only the
            object ID is required in the feed. The import ignores the other object
            attributes.</td>

        </tr>
      </tbody>
    </table>

DELETE mode deletes objects in the feed. Likewise, REPLACE mode deletes and then recreates objects in the feed. Performing a REPLACE import just to change one object deletes the complete object set.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_warning.png)

Warning **Active Data imports always use REPLACE mode.** When you import Active Data CSV files, the import permanently deletes any attributes that aren’t in the file. Always make sure your CSV file contains all attributes you want to retain. For more information, see [Import Active Data .csv Files](https://help.salesforce.com/s/articleView?id=cc.b2c_importing_active_data_csv_files.htm&release=264.0.0&type=5 "Import Active Data .csv files to use production active data on your B2C Commerce Sandbox instance or to test active data sorting rules. Download the daily active data feed from your Production instance and import it into your Sandbox.").

## Deleting a Single Object in a Feed

Some B2C Commerce imports accept a `mode` attribute on an individual element. The only supported element mode is DELETE, which overrides the process import mode for that element. Use element-level DELETE when you send changed data to B2C Commerce. A single import process can then create, update, and delete objects.

Consider this example, where the import deletes a specific product with `product-id` _PN-00001_:

`<product product-id="PN00001" mode="delete"/>`

## REPLACE-Only Elements and Delta Feeds

We recommend that you use delta feeds for B2C Commerce production imports. Delta feeds contain only the changes from the previous feed. Delta feeds are smaller to archive, quicker to import, easier to troubleshoot, and less vulnerable to network interruptions. However, for some schemas, some elements override the global import mode and always use REPLACE mode. Leave these elements out of delta feeds, because they require the full set of objects in every import feed. For example, the `bundled-products` element always uses REPLACE, so you can't include bundled products in a delta catalog feed.

## List-Type Elements

For list-type elements in an XML file, a B2C Commerce import replaces the database list with the list in the file, in MERGE or REPLACE mode.

If the import file doesn't contain the list element:

- In MERGE mode, the database list remains.
- In REPLACE mode, the import deletes the database list.

## Import Mode Processing Examples

This example shows how the import mode you choose updates objects in the B2C Commerce database.

The feed contains these values:

- A+a\- an object with a new attribute
- B\-a - an object with an attribute removed
- C - an object left unchanged
- D - a new object
- FΔa - an object with an attribute value that is changed

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Absent from the XML file is an object that exists in the database (E).

   
| XML File Objects | Pre-Import Database Objects | Import Mode | Post-Import Database Objects |
| --- | --- | --- | --- |
| A+a, B\-a, C, D, FΔa | A, B, C, E, F | MERGE | A+a, B, C, D, E, FΔa |
|   |   | UPDATE | A+a, B, C, E, FΔa |
|   |   | REPLACE (except price books) | A+a, B\-a, C, D, FΔa |
|   |   | REPLACE (price books) | A+a, B\-a, C, D, FΔa |
|   |   | DELETE (except price books) | E |
|   |   | DELETE (price books) |   |

MERGE and UPDATE keep attributes that are missing from the feed, so the result shows B instead of B\-a. To remove an attribute, you sometimes set its value to none or blank instead of changing the import mode. The value to use depends on the attribute.

UPDATE doesn't create object D.

Object E stays in every table scenario except price books. A REPLACE or DELETE import of a price book replaces or deletes the entire price book, including data not in the feed. For other imports, every mode keeps objects that are missing from the feed. Plan how to remove outdated objects explicitly.

When you import an inventory list in REPLACE mode, the import deletes any inventory record that isn’t in the file. If the same inventory list appears more than once in the file, the import also deletes the elements imported earlier from that file.

#### See Also

- [Removing Outdated Objects in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_removing_outdated_objects.htm&release=264.0.0&type=5 "We recommend a DELETE feed to remove outdated objects from a B2C Commerce instance. A DELETE feed lists the objects to remove, and you import it in DELETE mode. This method works for all object types and keeps data that you enrich in Business Manager. Other methods depend on the object type and on whether you enrich backend data in Business Manager.")
- [File Formats in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_file_formats.htm&release=264.0.0&type=5 "B2C Commerce accepts only XML import files that conform to the B2C Commerce schema files. B2C Commerce no longer supports preprocessing comma-separated value (CSV) files.")