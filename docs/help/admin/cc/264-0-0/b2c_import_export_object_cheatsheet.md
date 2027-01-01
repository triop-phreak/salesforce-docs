---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 67a8c2b0b98295a32b0580d1a1d77021eb2e155e9dcf6ed65152f08a8ea5be38
title: Import and Export Object Cheatsheet in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_import_export_object_cheatsheet.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_import_export_object_cheatsheet.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 03716a332bfd838c024a32be19cd3696a6060001df9c98034ed2ef2c23975cb8
description: Learn about and access B2C Commerce object type-specific import and export capabilities.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Import and Export Object Cheatsheet in B2C Commerce

Learn about and access B2C Commerce object type-specific import and export capabilities.

The following table describes object type-specific import and export capabilities based on available schema files, Business Manager features, and pipelets. You can click the links for additional information on each type of object to export.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d105465e42">Objects</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d105465e45">Schema File</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d105465e48">Business Manager Location</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d105465e51">Pipelet</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_ab_testing_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="Import and export A/B test configurations in B2C Commerce to back up tests, replicate them from staging to production, or migrate them in a site import/export bundle. You don't need to recreate the tests manually in Business Manager.">A/B
              Tests</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e45 ">abtest.xsd</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Online Marketing</strong> | <strong class="uicontrol">Import &amp; Export Online Marketing</strong></span> or Include A/B tests in Site Import &amp; Export.</td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e51 ">
            <p>ExportABTests</p>
            <p style="margin-bottom:0;">ImportABTests</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">(Business Manager extensions can't be imported or
            exported.)</td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">bmext.xsd</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 ">N/A</td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">N/A</td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e42 ">Active Data</td>

          <td data-label="Schema File" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e45 ">
            <p>(No schema) To import active data, use a .csv file. </p>
            <p><strong>Warning:</strong> Active data imports always use REPLACE mode. Attributes not
              included in the CSV file are permanently deleted. See <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_import_modes.htm&amp;release=264.0.0&amp;type=5" title="The import mode defines how B2C Commerce interprets every object in an import feed. Import modes apply to all B2C Commerce schema import files.">Import Modes</a>.</p>
            <p style="margin-bottom:0;">For more information, see <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_downloading_active_data_on_production.htm&amp;release=264.0.0&amp;type=5" title="If active data is enabled for your B2C Commerce site, all data is accumulated from your Production instance and automatically imported into your Production and Staging instances.">Download Active Data on Production</a> and <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_importing_active_data_csv_files.htm&amp;release=264.0.0&amp;type=5" title="Import Active Data .csv files to use production active data on your B2C Commerce Sandbox instance or to test active data sorting rules. Download the daily active data feed from your Production instance and import it into your Sandbox.">Import Active Data .csv Files</a>. </p>
          </td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Online Marketing</strong> | <strong class="uicontrol">Active Data</strong> | <strong class="uicontrol">Import</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e51 ">
            <p style="margin-bottom:0;">ImportActiveData</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_cache_settings_import_export.htm&amp;release=264.0.0&amp;type=5" title="Use the cache settings object to manage static cache time to live, cache enablement, and page cache partitions.">Cache
              Settings</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">cache-settings.xsd</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Site Development</strong> | <strong class="uicontrol">Site Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">N/A</td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">(Campaigns are no longer imported separately from
            promotions.)</td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">(See promotions.xsd)</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 ">Imported as part of promotions</td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">ImportCampaigns (deprecated)</td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_catalog_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="Import an entire catalog at once; the import operation includes the catalog and any categories and products within the catalog. Export works similarly; you export the entire catalog at once.">Catalog and
              Product Information</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">
            <p>catalog.xsd</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Entire catalog.
            </p>
          </td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Products and Catalogs</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">
            <p>ImportCatalog</p>
            <p>(Import configuration: Delete catalog before import)</p>
            <p>ExportCatalog</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Passed categories, products of passed categories,
              category assignments of passed categories, all recommendations in catalog,
              and all shared product options in catalog.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_content_and_content_library_folder_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="Use the library.xsd schema to import and export content and content libraries.">Content and Library Folders</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">
            <p>library.xsd</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Entire library.
            </p>
          </td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Content</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">
            <p>ImportContent</p>
            <p>ExportContent</p>
            <p>
              <em>Granularity:</em> Passed folders and content assets of passed folders.
            </p>
            <p style="margin-bottom:0;">For images, create a job that uses FTPClient or WebDAVClient to move files
              into the correct location in the cartridge.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_content_slot_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="Using Business Manager, import existing content slot configurations to use with a new instance, and export them for transfer between instances. The slots themselves aren’t imported or exported, but page templates define them (in UX Studio). Slot configurations only reference those slots (using the slot ID). Within Business Manager, the elements in the slot.xsd control the visibility of a slot.">Content
              Slots</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">slot.xsd</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Online Marketing</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">
            <p>ImportSlots</p>
            <p style="margin-bottom:0;">ExportSlots</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_coupons_and_coupon_code_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="Coupons are imported as XML and exported as comma-separated value (CSV) files. Use the coupon.xsd schema file to import merchant-generated coupons.">Coupons and
                Coupon Codes</a>
            </p>
            <p style="margin-bottom:0;">(Coupon codes can't be imported.)</p>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">
            <p>coupon.xsd</p>
            <p>CSV format</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Selected coupons.
            </p>
          </td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Online Marketing</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">
            <p>ImportCoupons</p>
            <p>ExportCouponCodes</p>
            <p>ExportCoupons</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Passed coupons.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_customer_group_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="You can use the elements in the customergroup.xsd and considerations when creating values for them.">Customer
              Groups</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">customergroup.xsd</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Customers</strong> | <strong class="uicontrol">Import &amp; Export</strong></span> and <span class="menucascade"><strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Site Development</strong> | <strong class="uicontrol">Site Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">
            <p>ImportCustomerGroups</p>
            <p>ExportCustomerGroups</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Passed customer groups.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_customer_list_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="Use the elements in the customer.xsd and considerations when creating values for them.">Customer</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e45 ">customer.xsd</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Customers</strong> | <strong class="uicontrol">Import &amp; Export</strong> | <strong class="uicontrol">Customer</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e51 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_customer_list_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="The customerlist2.xsd contains the meta information and security preferences of the list itself, and all the customers. Each file represents one customer list if you perform a site export and select all the lists. Each file takes the name of the list itself, for example, SiteGenesis.xml for the SiteGenesis customer list.">Customer
              List</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">
            <p style="margin-bottom:0;">customerlist2.xsd</p>
          </td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 ">
            <p><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Customers</strong> | <strong class="uicontrol">Import &amp; Export</strong> | <strong class="uicontrol">Customer Lists</strong></span></p>
            <p style="margin-bottom:0;"><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Site Development</strong> | <strong class="uicontrol">Site Import &amp; Export</strong></span></p>
          </td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">
            <p>ImportCustomerList</p>
            <p style="margin-bottom:0;">ExportCustomerList</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_custom_object_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="Gain a better understanding of the elements in the customobject.xsd and considerations when creating values for them.">Custom
              Objects</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">
            <p>customobject.xsd</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> All custom objects of selected type.
            </p>
          </td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Custom Objects</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">
            <p>ImportCustomObjects</p>
            <p>ExportCustomObjects</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Passed custom objects.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_custom_metadata_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="When using the system meta data import functionality, the entire definition is replaced. For example, suppose you have a custom group with three attribute groups and you want to add another attribute group to make four attribute groups. In this case, specify all four attribute group definitions in the import file.">Custom
              Object Type Definitions</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">
            <p>metadata.xsd</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Organization's custom object type definitions.
            </p>
          </td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 ">
            <p><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Site Development</strong> | <strong class="uicontrol">Site Import &amp; Export</strong></span></p>
            <p>
              <span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Site Development</strong> | <strong class="uicontrol">Import &amp; Export</strong></span>
            </p>
            <p style="margin-bottom:0;">Importing from the Site Development module (not Site Import/Export) lets you
              delete all custom objects before import. This option provides for the
              deletion of existing metadata.</p>
          </td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">
            <p>ExportMetaData</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Organization custom object type definitions.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_custom_metadata_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="When using the system meta data import functionality, the entire definition is replaced. For example, suppose you have a custom group with three attribute groups and you want to add another attribute group to make four attribute groups. In this case, specify all four attribute group definitions in the import file.">Custom
              Preference Definitions</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">
            <p>metadata.xsd</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Organization's custom preference definitions.
            </p>
          </td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Site Development</strong> | <strong class="uicontrol">Site Import &amp; Export</strong></span> and <span class="menucascade"><strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Site Development</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">
            <p>ExportMetaData</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Organization custom preference definitions.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">(Forms can't be imported or exported.)</td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">form.xsd</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 ">N/A</td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">N/A</td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_geolocation_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="The geolocation.xsd schema supports importing store geolocations based on ZIP code.">Geolocation</a>
            </p>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">geolocation.xsd</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Site Development</strong> | <strong class="uicontrol">Site Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">
            <p>N/A</p>
            <p>(Object contains store geolocation information. This information doesn't
              apply to IP address geolocation, which can't be imported or exported.)</p>
            <p style="margin-bottom:0;">This object doesn't export geolocation information for orders. See order
              export for that information.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_gift_certificate_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="Use the giftcertificate.xsd schema file to import gift certificates.">Gift
              Certificates</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">
            <p>giftcertificate.xsd</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Selected gift certificates.
            </p>
          </td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Online Marketing</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">
            <p>ImportGiftCertificates</p>
            <p>ExportGiftCertificates</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Passed gift certificates.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e42 ">Gift registry (see product list)</td>

          <td data-label="Schema File" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e45 ">&nbsp;</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e48 ">&nbsp;</td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e51 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_inventory_list_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="Use the inventory.xsd schema file to import or export inventory lists.">Inventory Lists</a>
            </p>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">inventory.xsd</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Products and Catalogs</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">
            <p>ImportInventoryLists</p>
            <p style="margin-bottom:0;">ExportInventoryLists</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_order_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="For integration with external systems, and for working with test data, B2C Commerce can export and import order data as XML.">Orders</a>
            </p>
            <p style="margin-bottom:0;">(Only export is supported.)</p>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">
            <p>order.xsd</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Selected orders and credit card numbers are masked.
            </p>
          </td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 ">
            <p><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Ordering</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></p>
            <p style="margin-bottom:0;">Contact Customer Support for information about importing
              orders.</p>
          </td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">
            <p>ExportOrders</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Passed orders and credit card numbers are masked or
              encrypted.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_payment_method_information_import_export.htm&amp;release=264.0.0&amp;type=5" title="Import or export payment method information (schema file paymentmethod.xsd) through site import and export, or directly from Merchant Tools, Ordering, Import &amp; Export in Business Manager. The Ordering module handles payment methods but not payment processors.">Payment Methods</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">paymentmethod.xsd</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Ordering</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">N/A</td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_payment_processor_information_import_export.htm&amp;release=264.0.0&amp;type=5" title="Import or export payment processor information (schema file paymentprocessor.xsd) only through site import and export, from Administration, Site Development, Site Import &amp; Export in Business Manager. The Ordering module doesn't handle payment processors, unlike payment methods.">Payment Processor Information</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">paymentprocessor.xsd</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Site Development</strong> | <strong class="uicontrol">Site Import &amp; Export</strong></span> and <span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Online Marketing</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">N/A</td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_pricebook_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="Use the pricebook.xsd schema file to import and export price books, including the delete, delete-all, UPDATE, REPLACE, and MERGE modes that control how price entries are added or removed.">Price
              Books</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">
            <p>pricebook.xsd</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Selected price books.
            </p>
          </td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Products and Catalogs</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">
            <p>ImportPriceBooks</p>
            <p>ExportPriceBooks</p>
            <p style="margin-bottom:0;">
              <em>Granularity: </em>Passed price books.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">Product Images</td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">N/A</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Products and Catalogs</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">Create a job that uses FTPClient or WebDAVClient to move files
            into the correct location in the cartridge.</td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_product_list_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="Use the productlist.xsd schema file to import and export product lists.">Product
              List</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e45 ">productlist.xsd</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Customers</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e51 ">
            <p>ImportProductLists</p>
            <p style="margin-bottom:0;">ExportProductLists</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_promotion_and_campaign_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="Use the promotion.xsd schema file to import campaigns and promotions. Promotions can be assigned to multiple campaigns.">Promotions</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">promotion.xsd</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Online Marketing</strong> | <strong class="uicontrol">Import &amp; Export</strong></span> and <span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Site Development</strong> | <strong class="uicontrol">Site Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">
            <p>ImportPromotions</p>
            <p style="margin-bottom:0;">ExportPromotions</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_schedule_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="Use the schedules.xsd schema file to import schedules.">Schedules</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">schedules.xsd</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Site Development</strong> | <strong class="uicontrol">Site Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">N/A</td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_search_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="Use the Search object to import and export search-related elements including stop words, search term completion suggestions, synonyms, hypernyms, redirects, searchable attributes, search preferences, and sorting rules.">Search
              Information </a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">
            <p>search2.xsd</p>
            <p>search.xsd</p>
            <div>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> Search.xsd is deprecated and was removed on April 15, 2011.</div>
                </div>
              </div>
            </div>
          </td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 ">
            <p>Files based on both search.xsd and search2.xsd are exported from <span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Site Development</strong> | <strong class="uicontrol">Site Import &amp; Export</strong></span> when you select the Search Settings option.</p>
            <p style="margin-bottom:0;">A file based on search2.xsd is exported from <span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Search</strong> | <strong class="uicontrol">Import &amp; Export</strong></span>. No file based on search.xsd is exported here.</p>
          </td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">N/A</td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_search_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="Use the preferences.xsd schema for importing search preferences.">Search
              Preferences</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">preferences.xsd</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Site Development</strong> | <strong class="uicontrol">Site Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">N/A</td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_services.htm&amp;release=264.0.0&amp;type=5" title="The services.xsd schema file describes all web service profile and credential data. B2C Commerce encrypts credentials during a services export.">Services</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e45 ">&nbsp;</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Site Development</strong> | <strong class="uicontrol">Site Import &amp; Export</strong></span> and <span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Operations</strong> | <strong class="uicontrol">Import &amp; Export</strong> | <strong class="uicontrol">Services</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e51 ">
            <p>ImportServices</p>
            <p>ExportServices</p>
            <p style="margin-bottom:0;">
              <em>Granularity: </em>All services.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_shipping_method_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="Use the shipping.xsd schema file to import shipping methods.">Shipping Methods</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">
            <p>shipping.xsd</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Selected shipping methods.
            </p>
          </td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Ordering</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">
            <p>ImportShippingMethods</p>
            <p>ExportShippingMethods</p>
            <p style="margin-bottom:0;">
              <em>Granularity: </em> Passed shipping methods.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_site_import_export.htm&amp;release=264.0.0&amp;type=5" title="The site.xsd schema file describes the structure of data that is exported from an instance to a zip file, or imported from a .zip file. The site.xsd file describes all site-related data and global, non-site-related data (that is, organization-level data, such as shipping methods).">Sites</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">site.xsd</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Site Development</strong> | <strong class="uicontrol">Site Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">N/A</td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_search_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="Use the sort.xsd schema to import sorting rules and dynamic attributes.">Sorting
              Rules</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e45 ">sort.xsd</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Site Development</strong> | <strong class="uicontrol">Site Import &amp; Export</strong></span> and <span class="menucascade"><strong class="uicontrol">Search</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e51 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_source_code_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="Import and export source code groups and source codes using XML documents formatted with the sourcecode.xsd and promotion.xsd schemas.">Source-Code
              Groups</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">
            <p>sourcecode.xsd</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Selected source-code groups.
            </p>
          </td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Online Marketing</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">
            <p>ImportSourceCodes</p>
            <p>ExportSourceCodes</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Passed source-code groups.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">(Standard included file, not intended for import or
            export)</td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">xml.xsd</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 ">N/A</td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">N/A</td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_store_information_import_export.htm&amp;release=264.0.0&amp;type=5" title="Use the store.xsd schema file to import store information.">Store
              Information</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">
            <p>store.xsd</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Selected stores.
            </p>
          </td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Online Marketing</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">
            <p>ImportStores</p>
            <p>ExportStores</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Passed stores.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <p style="margin-bottom:0;">
              <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_custom_metadata_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="When using the system meta data import functionality, the entire definition is replaced. For example, suppose you have a custom group with three attribute groups and you want to add another attribute group to make four attribute groups. In this case, specify all four attribute group definitions in the import file.">System Object Type Extensions</a>
            </p>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">
            <p>metadata.xsd</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Organization's system object type extensions.
            </p>
          </td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Site Development</strong> | <strong class="uicontrol">Site Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">
            <p>ExportMetaData</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> Organization system object type extensions.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e42 ">
            <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_tax_table_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="Use the tax.xsd schema file to import tax rates.">Tax
              Tables</a>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e45 ">
            <p>tax.xsd</p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> All tax classes, tax jurisdictions, and tax rates.
            </p>
          </td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Ordering</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d105465e51 ">
            <p>ImportTaxTable</p>
            <p>ExportTaxTable</p>
            <p style="margin-bottom:0;">
              <em>Granularity: </em>All tax classes, tax jurisdictions, and tax rates.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e42 ">
            URL
            Redirects
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e45 ">redirecturl.xsd</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Site Development</strong> | <strong class="uicontrol">Site Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e51 ">N/A</td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e42 ">
            <p>
              <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_url_rules_object_import_export.htm&amp;release=264.0.0&amp;type=5" title="Use the redirecturl.xsd schema file to import URL redirects.">URL
                Rules</a>
            </p>
            <div>
              <div class="slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium">
                <div class="slds-media slds-media_responsive">
                  <div class="slds-media__figure"><span class="slds-icon_container slds-icon_container_circle slds-icon-note-note"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png" alt="Note"></span></div>
                  <div class="slds-media__body" style="padding-top:.5rem;padding-bottom:.5rem;"><span class="slds-text-title_caps">Note</span> To export legacy SEO support rules, use site preferences.</div>
                </div>
              </div>
            </div>
          </td>

          <td data-label="Schema File" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e45 ">
            <p>url-rules.xsd </p>
            <p style="margin-bottom:0;">
              <em>Granularity:</em> All rules determining the format of URLs for the
              storefront.
            </p>
          </td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e48 "><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Site Development</strong> | <strong class="uicontrol">Site Import &amp; Export</strong></span></td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e51 ">N/A</td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e42 ">Web services (see Services)</td>

          <td data-label="Schema File" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e45 ">&nbsp;</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e48 ">&nbsp;</td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e51 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Objects" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e42 ">Wish Lists (see product lists)</td>

          <td data-label="Schema File" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e45 ">&nbsp;</td>

          <td data-label="Business Manager Location" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e48 ">&nbsp;</td>

          <td data-label="Pipelet" class="slds-cell-wrap" style="vertical-align:top;" headers="d105465e51 ">&nbsp;</td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note The form.xsd file isn't intended for import or export. Use this file as a guideline for defining form definitions. The bmext.xsd file is used to define Business Manager extensions. Put files in this format in their own cartridge and the cartridge added to the site cartridge path.