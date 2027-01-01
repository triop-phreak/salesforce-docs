---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7df251f98cd8e62786c1b2ba5eba92e4b85c23a4f83da9c5844e2107252656e2
title: Site-Specific Data Replication Tasks
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_site_specific_data_replication_tasks.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_site_specific_data_replication_tasks.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f8fc3fd4f08c9ed24ae1c898c9b96a283bdf90cc200d29b04c341501dc4afb73
description: Site-specific data replication tasks handle data that belongs to one or more individual sites, such as campaigns and promotions, search indexes, and the site content library.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Site-Specific Data Replication Tasks

Site-specific data replication tasks handle data that belongs to one or more individual sites, such as campaigns and promotions, search indexes, and the site content library.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=cc.b2c_what_product.htm&release=264.0.0&type=5 "Salesforce Commerce includes the B2B Commerce and B2C Commerce products. It’s important to know which product you’re using so that you can access the correct documentation and resources.")

For tasks that replicate data for your entire organization, see [Global Data Replication Tasks](https://help.salesforce.com/s/articleView?id=cc.b2c_data_replication_tasks.htm&release=264.0.0&type=5 "Global data replication tasks handle data that applies to your entire organization, such as catalogs and price books.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d34513e56">Task</th>
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" id="d34513e59">Data</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d34513e62">Notes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e56 ">A/B Tests</td>

          <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e59 ">Replicates the site's A/B tests. </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e56 ">A/B Tests and Experiences</td>

          <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e59 ">
            <p>Replicates the site's A/B tests, promotions, slot configurations, and
              sorting rules. These system object type extensions are also replicated.</p>
            <ul>
              <li>Promotion</li>

              <li>SlotConfiguration</li>

            </ul>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">This task is a superset of the A/B Tests task.</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Active Data Feeds</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">All active data feed definitions.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">Active data, such as metrics, isn't replicated. Import active data from
            your production instance into a staging or development instance. Replicate
            active data feeds before importing active data to make sure that the data
            matches.</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Agentic Commerce Search</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">
            <p>Agentic Commerce Search indexes and merchandising rules on
              the external search service, including:</p>
            <ul>
              <li>Search Indexes—the Agentic Commerce Search indexes on the external
                search service</li>

              <li>Merchandising Rules—the Agentic Commerce Search merchandising rules
                on the external search service</li>

            </ul>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">
            <p>Search Indexes and Merchandising Rules are visible and functional only
              when Agentic Commerce Search and its replication feature are turned
              on.</p>
            <p>The Search Indexes task replicates lexical search indexes. It doesn't replicate Agentic Commerce Search indexes or
              merchandising rules. To replicate that data, select <strong class="uicontrol">Agentic
                Commerce Search</strong>.</p>
            <p style="margin-bottom:0;">The <span class="apiname">ExecuteDataReplication</span> job
              step reads <samp class="filepath">datareplicationtasks.json</samp>. The site key
              <code>agentic_commerce_search</code> accepts
              <code>true</code>, or an object with these true or false properties:
              <code>agentic_commerce_search_indexes</code>,
              <code>agentic_commerce_merchandising_rules</code>, and
              <code>all</code>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Cache Settings</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">Cache settings, including page cache settings, time to live (TTL) of static content, and page cache partitions.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">This task overrides the Page Cache setting of the replication process.
            Replicating cache settings invalidates the cache.</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Campaigns</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">
            <p>Campaigns and promotions, including promotion images. These
              system object type extensions are also replicated.</p>
            <ul>
              <li>Campaign</li>

              <li>Promotion</li>

            </ul>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">
            <p>When you select this task, also replicate the source code groups,
              customer groups, and coupons used by your campaigns and promotions.</p>
            <p style="margin-bottom:0;">If you
              have customized Campaign or Promotion objects, replicate Custom Object
              Types first. </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Content Library</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">
            <p>Library content, including content assets, folders, folder
              ranking, and library static content (title, description, URL, HTML content,
              and templates). These system object type extensions are also replicated.</p>
            <ul>
              <li>Content</li>

              <li>Folder</li>

              <li>Library</li>

            </ul>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">
            <p>Only content in the site's private content library is included. This
              setting doesn't include content in shared libraries.</p>
            <p>Content feeds aren't
              replicated. Configure them directly on the target instance.</p>
            <p style="margin-bottom:0;">The
              replicated folder is
              <samp class="filepath">https://<var>[hostname]</var>/on/demandware.servlet/webdav/<var>[organization]</var>/Libraries/<var>[library
                  name]</var>
              </samp>.
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Content Slots</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">Slots and slot configurations, including definitions of
            slot schedules, callouts, and assets. The system type extension
            SlotConfiguration is also replicated.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">
            <p>Slot content is often in a shared library, which is replicated as global
              data.</p>
            <p style="margin-bottom:0;">When you run this task, also replicate the categories referenced
              by your slots.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Commerce Feature State</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">Commerce app installation and configuration state for the
            site, including install status, configuration status, version, timestamps,
            and metadata. The replication process updates the CommerceFeatureState
            system object type extension on the target system. </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">
            <p>This task replicates the feature-state settings that record which
              Commerce App Packages (CAPs) are installed and configured for the
              site.</p>
            <p>The replication task:</p>
            <ul>
              <li>Replicates each CAP's install status, configuration status, version,
                timestamps, and metadata.</li>

              <li>Doesn't replicate the CAP's cartridge code.</li>

            </ul>
            <p style="margin-bottom:0;">When you promote CAPs from staging to production, include
              this task so that B2C Commerce syncs feature
              configurations.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Coupons</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">Coupon IDs, definitions, and codes. The system object type
            extension Coupon is also replicated.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">Coupon redemptions and coupon export status aren't replicated.</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Custom Objects</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">Site-scope custom objects that are of types defined as
            Replicable. To make sure that you have the latest version, this task also
            replicates custom object types that were replicated before.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">
            <p>Replicate a custom object type before replicating custom objects of that
              type.</p>
            <p>In development and production instances, B2C Commerce removes or overwrites custom object types that you don't manage in the staging instance.</p>
            <p style="margin-bottom:0;">Custom objects of types defined as Not Replicable aren't
              included.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Customer Groups</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">Customer group definitions and roles. The system object
            type extension CustomerGroup is also replicated.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">
            <p>Calculated group memberships aren't replicated. When you replicate
              dynamic customer groups, they don't have members on the target instance
              until the background process that populates them runs.</p>
            <p style="margin-bottom:0;">Individual customer
              records aren't included.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Dynamic Content</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">External systems manage all dynamic content.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e56 ">OCAPI Settings</td>

          <td data-label="Data" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e59 ">Open Commerce API settings for this site.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Payment</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">
            <p>Payment processors, payment methods, payment cards,
              payment-specific system preferences, and all custom preferences. These
              system object type extensions are also replicated.</p>
            <ul>
              <li>PaymentCard</li>

              <li>PaymentMethod</li>

              <li>SitePreferences</li>

            </ul>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">Before replicating this data, replicate all changed global and site
            preferences.</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Preferences </td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">
            <p>Site-specific system and custom preferences, including:</p>
            <ul>
              <li>Active system locales</li>

              <li>Basket persistence and behavior</li>

              <li>Catalog assignments</li>

              <li>User-defined custom preferences</li>

              <li>Customer list assignments</li>

              <li>Gift certificate email notifications</li>

              <li>Inventory assignments</li>

              <li>Order, invoice, shipment, and customer number sequencing rules</li>

              <li>Order export delay</li>

              <li>Price book assignments</li>

              <li>Product lock times</li>

              <li>Search and spell-check behavior</li>

              <li>Site Preferences system object with custom attributes and values</li>

              <li>Site cartridge path</li>

              <li>SEO support (deprecated; use Site URLs instead)</li>

              <li>Storefront time zone and location</li>

            </ul>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">
            <p>Select <strong class="uicontrol">System Preferences</strong> or <strong class="uicontrol">Custom
                Preferences</strong>. To include both, select
              <strong class="uicontrol">Preferences</strong>. If you select
              <strong class="uicontrol">Preferences</strong>, the cartridge path is also
              replicated.
            </p>
            <p>If you replicate all preferences or custom preferences, the
              system object type extension SitePreferences is also
              replicated.</p>
            <p style="margin-bottom:0;">You define guided search settings individually for each instance in the Primary Instance Group.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Search Indexes</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">
            <p>Search indexes and dictionaries, including:</p>
            <ul>
              <li>Products</li>

              <li>Spelling</li>

              <li>Content</li>

              <li>Redirects</li>

              <li>Synonyms</li>

              <li>Suggestions</li>

              <li>Rankings</li>

              <li>Stopwords</li>

              <li>Hypernyms</li>

              <li>Sorting configuration</li>

            </ul>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">
            <p>Availability and active data indexes aren't included because they depend
              on inventory data that's available only on the production instance.</p>
            <p>This
              task replicates lexical search indexes. It doesn't
              replicate Agentic Commerce Search indexes or merchandising rules. To
              replicate that data, select <strong class="uicontrol">Agentic Commerce
                Search</strong>.</p>
            <p>The
              search index update schedule isn't included. Configure it directly on the
              target instance.</p>
            <p>Use the Preferences task to replicate search
              preferences.</p>
            <p>Replicate the templates, pipelines, and other code
              underlying your search feature. However, you can't change the underlying B2C
              Commerce search and navigation processes.</p>
            <p style="margin-bottom:0;">Rebuild your
              search indexes, and make sure the rebuild is complete before you
              replicate them. When you replicate search indexes, turn off incremental
              and scheduled indexing, and stop other jobs. Replication fails when an
              index is being rebuilt or modified.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Shipping Methods</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">All data about shipment and shipping methods. The
            system object type extension ShippingMethod is also replicated.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Social Integration</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">Social commerce integration data for this site, including channel domains and their catalog assignments.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Storefront URLs</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">
            <p>SEO and static mappings, including:</p>
            <ul>
              <li>Catalog URLs—generated category URLs, catalog-specific URL rules and
                product/category settings, locale settings, and general settings
                (lowercase and special character substitution)</li>

              <li>Content URLs—generated folder URLs, library-specific URL rules and
                product/category settings, locale settings, and general settings
                (lowercase and special character substitution)</li>

              <li>Pipeline URLs—pipeline aliases, locale settings, and general
                settings (lowercase and special character substitution)</li>

              <li>Redirects—static mappings, dynamic mappings, and
                URL redirects</li>

            </ul>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">
            <p>Select <strong class="uicontrol">Catalog URLs</strong>, <strong class="uicontrol">Content
                URLs</strong>, <strong class="uicontrol">Pipeline URLs</strong>, or
              <strong class="uicontrol">Redirects</strong>. Selecting
              <strong class="uicontrol">Storefront URLs</strong> includes all URLs and rules.
            </p>
            <p style="margin-bottom:0;">Site aliases
              aren't included.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Sorting</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">All sorting rules and storefront sorting options.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Source Codes</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">All defined source codes and source code groups. The system
            object type extension SourceCodeGroup is also replicated.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">Source code redemptions aren't replicated.</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Stores</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">
            <p>All defined stores and store groups, including addresses
              and store hours. These system object type extensions are also replicated.</p>
            <ul>
              <li>Store</li>

              <li>StoreGroup</li>

            </ul>
          </td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">&nbsp;</td>

        </tr>
        <tr class="">
          <td data-label="Task" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e56 ">Taxation</td>

          <td data-label="Data" class="slds-cell-wrap" style="text-align:left;vertical-align:top;" headers="d34513e59 ">Tax classes, jurisdictions, rates, and tax-specific system
            preferences.</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d34513e62 ">Tax calculation relies on the jurisdiction settings, which are part of
            system preferences. Taxation replication includes the jurisdiction settings.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Data Replication Processes in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_data_replication_processes.htm&release=264.0.0&type=5 "Each data replication process copies data, metadata, and files or reverts the most recent data replication copy.")
- [Create a Data Replication Process in B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_create_data_replication_process.htm&release=264.0.0&type=5 "Trigger a data replication process manually, schedule it to run at a specified time or recur at a specified interval, or create a job to run it.")