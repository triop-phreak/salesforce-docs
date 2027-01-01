---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d5d9bdc714ecdcc2968887f3e88fd32bd0e6548f7f3f19f1b29035ca10decf35
title: Content and Content Library Folder Object Import and Export in B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_content_and_content_library_folder_object_import_export.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_content_and_content_library_folder_object_import_export.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c9bc083d570710520517cf3dc0656a09d0990c84e90457d000b3489b1b788064
description: Use the library.xsd schema to import and export content and content libraries.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Content and Content Library Folder Object Import and Export in B2C Commerce

Use the library.xsd schema to import and export content and content libraries.

When importing or exporting content and content libraries, keep the following in mind:

- Use pipelets to zip or unzip content images.
- Manually upload gzipped files using Business Manager, as long as the files or images can be validated.
- Manually upload zipped files using Business Manager. When uploading zipped files, make sure to use a utility that doesn't include extraneous files. For example, the \_MacOS folder created by the Mac system compression utility.
- You can't use WebDAV to move files on staging or production instances.
- To move files into their correct location in the cartridge, create a job that uses FTPClient or WebDAVClient.
- When creating job steps to import or export a private library, along with the library ID, you configure site-specific context as a scope for the job step flow.
    - Organization: Executes the flow for the instance and exports the shared library with the given ID.
    - Specific Sites: Use if the export is site-specific. Executes the job flow and exports the private library only on the site you select.
    - All Storefront Sites: Use if the export is for all instance sites. Executes the job flow and exports the private library to all sites.
- Private libraries are listed in the Business Manager UI and appended with the site name for better reference. When configuring a private library for export, only use “library” and the ID. Appending the ID with the site name returns an error.

To export a content asset part of a private library, click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then navigate to **site** | **Merchant Tools** | **Content** | **Import & Export** and continue the export. The <library> tag of a private library doesn't have library-id as one of its attributes, while a shared library has the attribute set to the shared library's ID.

Import content in a private or a shared library at the same location. When the <library> tag has no library-id attribute, B2C Commerce treats it as the private library of the current site. To import content as part of a shared library, use a <library> tag with library-id attribute set to the shared library's ID.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:31.645569620253163%">
        <col style="width:68.35443037974683%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98658e106">Object Information</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98658e109">Details</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Object Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d98658e106 ">Schema file</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d98658e109 ">library.xsd</td>

        </tr>
        <tr class="">
          <td data-label="Object Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d98658e106 ">Granularity</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d98658e109 ">Entire library.</td>

        </tr>
        <tr class="">
          <td data-label="Object Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d98658e106 ">Business Manager import and export location</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d98658e109 ">
            <p><span class="menucascade"><strong class="uicontrol"><var>site</var></strong> | <strong class="uicontrol">Merchant Tools</strong> | <strong class="uicontrol">Content</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></p>
            <p style="margin-bottom:0;"><span class="menucascade"><strong class="uicontrol">Administration</strong> | <strong class="uicontrol">Sites</strong> | <strong class="uicontrol">Import &amp; Export</strong></span></p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Object Information" class="slds-cell-wrap" style="vertical-align:top;" headers="d98658e106 ">Pipelets</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d98658e109 "><a name="b2c_content_and_content_library_folder_object_import_export__ul_dkw_11j_smb"><!-- --></a>
            <ul id="b2c_content_and_content_library_folder_object_import_export__ul_dkw_11j_smb">
              <li>ImportContent</li>

              <li>ExportContent</li>

            </ul>
            <p><em>Granularity</em>: Passed folders and content assets of passed
              folders.</p>
            <p style="margin-bottom:0;"><strong>For Images</strong>: Create a job that uses FTPClient or WebDAVClient
              to move files into their correct location in the cartridge.</p>
          </td>

        </tr>
      </tbody>
    </table>

A site export results in an archive file (x.zip) containing a structured representation of all exported data including a folder structure, XML files, and static files. You can select which libraries (either private or shared) you want to export:

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Use the site import or export workflow to select the libraries to export.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:25.97402597402597%">
        <col style="width:74.02597402597402%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98658e223">Library Type</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98658e226">Details</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Library Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d98658e223 ">Private</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d98658e226 "><a name="b2c_content_and_content_library_folder_object_import_export__ul_rjh_q3f_tmb"><!-- --></a>
            <ul id="b2c_content_and_content_library_folder_object_import_export__ul_rjh_q3f_tmb">
              <li>XML appears within <code>/&lt;archive name&gt;/sites/&lt;site
                                        id&gt;/library/library.xml.</code>
              </li>

              <li>The <em>library-id</em> attribute is omitted on the top-level
                <code>&lt;library&gt;</code> element.
              </li>

              <li>Static content appears in a <em>static</em> subfolder in the
                folder structure.</li>

              <li>During site import, a <em>library.xml</em> file in this location
                refers to the private library for that site.</li>

              <li>During site import, B2C Commerce assumes that a
                <em>library.xml</em> file in this location refers to a shared
                library with the given folder ID.
              </li>

              <li>A private <em>library.xml</em> file always imports into the
                private library of the current or configured site, it does not
                follow the library to site assignment.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Library Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d98658e223 ">Shared</td>

          <td data-label="Details" class="slds-cell-wrap" style="vertical-align:top;" headers="d98658e226 "><a name="b2c_content_and_content_library_folder_object_import_export__ul_x4p_r3f_tmb"><!-- --></a>
            <ul id="b2c_content_and_content_library_folder_object_import_export__ul_x4p_r3f_tmb">
              <li>XML appears in the <code>/&lt;archive
                                        name&gt;/Libraries/&lt;library ID</code>&gt; folder.</li>

              <li>The XML file is called <em>library.xml.</em>
              </li>

              <li>The <em>library-id</em> attribute on the top-level
                <code>&lt;library&gt;</code> element is specified. <ul>
                  <li>If the library-id attribute is omitted on the top-level
                    &lt;library&gt; element, it is considered a Private
                    Library. <ul>
                      <li>B2C Commerce imports the file into the private
                        library of the current site, which can differ from
                        the library currently assigned to the current
                        site.</li>

                    </ul>
                  </li>


                </ul>
              </li>

              <li>The Content object supports site-specific attributes.</li>

              <li>Import and export custom attributes defined on the
                <em>Library</em> system object.
              </li>

              <li>Static content appears in a <em>static</em> subfolder in the
                folder structure.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Export a Page Designer Page](https://help.salesforce.com/s/articleView?id=cc.b2c_pd_export_page.htm&release=264.0.0&type=5 "Download one B2C Commerce Page Designer page, and the content on that page, as a library XML file.")
- [Import and Export Content Blocks](https://help.salesforce.com/s/articleView?id=cc.b2c_cb_import_export.htm&release=264.0.0&type=5 "Use a library XML file to move selected B2C Commerce content blocks between sites, without exporting the whole content library.")