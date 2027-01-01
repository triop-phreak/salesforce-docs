---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73d53f549f53487f40f31787d907c7e6af318f0d86aa571bf2afadde30272810
title: Global Data Replication Tasks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_data_replication_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_data_replication_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 952986b963ce5a1b6d4ebd3642675220421a4d65ffaa510e471a92f7b04a0618
description: Global data replication tasks handle data that applies to your entire organization, such as catalogs and price books.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Global Data Replication Tasks

Global data replication tasks handle data that applies to your entire organization, such as catalogs and price books.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

When you select replication tasks, consider the files that they affect.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Run the first replication to each target instance as a full global replication that includes all data. You can’t select individual tasks for the initial run.

For tasks that replicate data for individual sites, see [Site-Specific Data Replication Tasks](https://help.salesforce.com/s/articleView?id=cc.b2c_site_specific_data_replication_tasks.htm&release=264.0.0&type=5 "Site-specific data replication tasks handle data that belongs to one or more individual sites, such as campaigns and promotions, search indexes, and the site content library.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d88868e59">Task</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d88868e62">Data</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88868e65">Notes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e59 ">Assignment</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e62 ">All assignments and their mapping to qualifiers, sites, and
            experiences. The replication also updates the corresponding system object type extensions for this
            replication group on the target instance.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d88868e65 ">Assignments are a generic means to define what’s active under a set of
            conditions, such as for store-based pricing or a promotion. You can define
            the rules that determine shopper eligibility for what they
            receive.</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e59 ">CSC Settings</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e62 ">All Customer Service Center settings.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d88868e65 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e59 ">CSRF Allowlist Pipeline/Start
            Nodes</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e62 ">All CSRF allowlist pipeline and start nodes.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d88868e65 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e59 ">Catalogs </td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e62 ">
            <p>Select one or more catalogs to replicate. The content includes:</p>
            <ul>
              <li>Catalog-specific static content, such as catalog image resources</li>

              <li>Categories</li>

              <li>Explicit recommendations</li>

              <li>Products, including options, variation attributes, and sets</li>

            </ul>
            <p>The replication includes these system object type extensions:</p>
            <ul>
              <li>Catalog</li>

              <li>Category</li>

              <li>CategoryAssignment</li>

              <li>Product</li>

              <li>Recommendation</li>

            </ul>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d88868e65 ">
            <p>To include all catalogs, select <strong class="uicontrol">Catalogs</strong>. To
              exclude static content such as images, deselect <strong class="uicontrol">Static Content
              </strong> for all catalogs or individual catalogs. If you exclude static
              content, make sure that new and changed catalog image resources aren't
              referenced.</p>
            <p>The replication ignores cross-catalog product references,
              such as category assignments and recommendations. If you replicate individual catalogs that contain references to products in other
              catalogs, also replicate the referenced catalogs.</p>
            <p>Replicate
              custom objects used in catalog data, such as custom recommendation
              objects.</p>
            <p>When you replicate catalogs to production, replicate
              the associated search indexes at the same time.</p>
            <p>Dynamic
              recommendations aren’t replicated because they’re generated on each
              instance.</p>
            <p>Catalog feeds aren’t replicated. Configure them directly
              on each instance.</p>
            <p>The replicated folders are
              <samp class="filepath">https://<var>[hostname]</var>/on/demandware.servlet/webdav/<var>[organization]</var>/Catalogs/<var>[Catalog
                  name]</var></samp>.
            </p>
            <p style="margin-bottom:0;">For performance reasons, store no more than 100,000 objects
              (regular files and directories) in each directory that you create under
              <samp class="filepath">/on/demandware.servlet/webdav/Sites/Catalogs/<var>[Catalog
                  name]</var>/</samp>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e59 ">Custom Object Types</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e62 ">System object type extensions and custom object
            types.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d88868e65 ">
            <p>Define the custom object types in a staging instance before replicating
              them to development and production. Replicate a new custom object type
              before replicating a custom object of that type.</p>
            <p>Although you can define
              custom objects at the global or site level, define custom object
              types at the global level.</p>
            <p>This replication task deletes or
              overwrites all custom object types that were defined directly in the
              target instance.</p>
            <p style="margin-bottom:0;">Replicating a custom object type replicates only
              the type's definition, not its object instances (unless you also
              replicate custom objects). For example, replicate a custom object type to
              production without also replicating objects of that type that were used
              for testing on staging. To prevent objects of a type from being included
              when custom objects are replicated, set the type to <strong class="uicontrol">Not
                Replicable</strong>.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e59 ">Custom Objects</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e62 ">Organization-scope custom objects that are of types defined
            as Replicable. To make sure that you have the latest version, this task
            replicates custom object types that were already replicated.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d88868e65 ">
            <p>Replicate a custom object type before replicating custom objects of that
              type if the type hasn't been replicated before.</p>
            <p>Custom object types not
              managed in the staging instance are removed or overwritten in development
              and production instances.</p>
            <p style="margin-bottom:0;">Custom objects of types defined as <strong class="uicontrol">Not
                Replicable</strong> aren’t included.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e59 ">Customer Lists</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e62 ">All customer lists, including their settings, such as
            password requirements.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d88868e65 ">Customer profiles and sequence numbers aren’t replicated.</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e59 ">Geolocations</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e62 ">All geolocation data.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d88868e65 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e59 ">Global Sorting </td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e62 ">All global sorting rules.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d88868e65 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e59 ">Libraries </td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e62 ">
            <p>All shared library content, including content assets,
              folders, and library static content. These system object type extensions are
              also replicated.</p>
            <ul>
              <li>Content</li>

              <li>Folder</li>

              <li>Library</li>

            </ul>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d88868e65 ">To replicate shared library content, select
            <strong class="uicontrol">Libraries</strong>. To include content belonging to a
            specific library, select the library.
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e59 ">OAuth Providers</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e62 ">All OAuth providers.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d88868e65 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e59 ">OCAPI Settings</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e62 ">Global Open Commerce API settings.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d88868e65 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e59 ">Page Meta Tags</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e62 ">Page meta tag definitions and rules.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d88868e65 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e59 ">Payments Configuration</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e62 ">Salesforce Payments configuration of all sites.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d88868e65 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e59 ">Preferences </td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e62 ">
            <p>System and custom preferences, including:</p>
            <ul>
              <li>Currency and exchange rate settings</li>

              <li>Locale, region, and time zone settings</li>

              <li>Order, invoice, shipment, and customer number sequencing rules</li>

              <li>Organization Preferences system object with custom attributes and
                values</li>

              <li>Primary Instance Group time zone</li>

              <li>Supported countries and language codes</li>

              <li>User security policy</li>

            </ul>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d88868e65 ">
            <p>Select <strong class="uicontrol">System Preferences</strong> or <strong class="uicontrol">Custom
                Preferences</strong>. To include both, select
              <strong class="uicontrol">Preferences</strong>. If you select
              <strong class="uicontrol">Preferences</strong>, configure the global security Enforce
              HTTPS preference separately for each instance because the Preferences
              replication task doesn’t replicate this setting.
            </p>
            <p style="margin-bottom:0;">If you replicate all
              preferences or custom preferences, the system object type extension
              OrganizationPreferences is also replicated.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e59 ">Price Books</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e62 ">Product price books. The system object type extension
            PriceBook is also replicated.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d88868e65 ">Select <strong class="uicontrol">Price Books</strong> to include all price books, or
            select <strong class="uicontrol">Individual Price Book Selection</strong>. Individual
            price book replication works only for price books that are already available
            on the target instance.</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e59 ">Sites </td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e62 ">
            <ul>
              <li>Site definitions, including currency, taxation, and storefront server
                configuration settings</li>

              <li>Content library and assets</li>

              <li>Site preferences, including catalog assignments, price books,
                inventory, and customer lists</li>

              <li>Site cartridge path from the Preferences task </li>

            </ul>
            <p>The replication also includes system object type extensions. </p>
            <ul>
              <li>Content</li>

              <li>Folder</li>

              <li>Library</li>

              <li>SitePreferences</li>

            </ul>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d88868e65 ">
            <p>Select one or more sites to replicate. To include all sites, select
              <strong class="uicontrol">Sites</strong>.
            </p>
            <p>When you create a site or modify site
              data, run a global replication that includes its site task before running
              a site replication on it.</p>
            <p style="margin-bottom:0;">The replicated folder is
              <samp class="filepath">https://<var>[hostname]</var>/on/demandware.servlet/webdav/<var>[organization]</var>/Libraries/<var>[library
                  name]</var>
              </samp>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e59 ">Static content</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e62 ">Global static content (non-catalog and non-library static
            resources), including images loaded into site content slots and assigned to
            system and custom objects.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d88868e65 ">Avoid modifying or moving static content files when possible. These
            changes take a long time to replicate. For details, see <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_troubleshooting_replication.htm&amp;release=264.0.0&amp;type=5" title="These tips can help you troubleshoot some common replication issues.">Troubleshooting Replication in B2C Commerce</a>.</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e59 ">WebDAV Client Permissions</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d88868e62 ">Global WebDAV client permissions.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d88868e65 ">&nbsp;</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Data Replication Processes in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_data_replication_processes.htm&release=264.0.0&type=5 "Each data replication process copies data, metadata, and files or reverts the most recent data replication copy.")
- [Create a Data Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_data_replication_process.htm&release=264.0.0&type=5 "Trigger a data replication process manually, schedule it to run at a specified time or recur at a specified interval, or create a job to run it.")