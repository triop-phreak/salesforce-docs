---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 842df83c51c04437ba236b23a07c25bf65d09be719687a678ecce638ead95a15
title: View Change History
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_viewing_change_history.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_viewing_change_history.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d0c723b9862c162e38d9fa285e4d94fbb1ee7922b18fd1f3cb8399121dbfc756
description: Collect and view change history details for several B2C Commerce Business Manager data objects. Use the Business Manager Administrations Change History module to search for and view change history data.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# View Change History

Collect and view change history details for several B2C Commerce Business Manager data objects. Use the Business Manager Administrations Change History module to search for and view change history data.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

Use the Business Manager Administrations Change History module to search for and view change history data.

1. Click App Launcher ![App Launcher](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/appLauncher.png), and then select **Administration** | **Operations** | **Change History**.
2. Select an object type or enter an object ID to restrict the search to objects of the specified type or ID.
    
    The list includes the object types that you enabled change history tracking for the corresponding module and their related object types. The list of types changes depending on the enabled settings.
3. Select the scope to restrict the search to objects existing within a limited context.
    
    For example, if you select **Product** as the object type and a specific catalog as the scope, the page returns changes for products within the context of the selected catalog. It omits changes for products related to price books, inventory lists, and other catalogs. By default, the scope is set to All, indicating that B2C Commerce returns changes across all contexts (or scopes).
4. Select an action to restrict the search further. High-level actions include:
    
    - All, which includes Object Creation, Object Deletion, and Object Update
    - Object Creation
    - Object Deletion
    - Object Update
    
    If an Object Update action can’t be further restricted, the value Attributes appears instead of the value Object Update.
5. Further restrict object updates depending on the object type, as shown in the following table:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col>
              <col>
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139515e134">Object type</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d139515e137">Update actions</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">A/B test</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_wls_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_wls_cpc_fwb">
                    <li>All</li>

                    <li>Attributes</li>

                    <li>A/B test Segments</li>

                    <li>Slot Configuration A/B test Assignments</li>

                    <li>Promotion A/B test Assignments</li>

                    <li>Sorting Rule A/B test Assignments</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Campaign</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_xls_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_xls_cpc_fwb">
                    <li>All</li>

                    <li>Attributes</li>

                    <li>Promotion Campaign Assignments</li>

                    <li>Slot Configuration Campaign Assignments</li>

                    <li>Sorting Rule Campaign Assignments</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Catalog</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_yls_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_yls_cpc_fwb">
                    <li>All</li>

                    <li>Attributes</li>

                    <li>Catalog Site Assignments</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Category</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_zls_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_zls_cpc_fwb">
                    <li>All</li>

                    <li>Attributes</li>

                    <li>Search Refinement Definitions</li>

                    <li>Category Links</li>

                    <li>Product Category Assignments</li>

                    <li>Attribute Groups</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Content</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_bms_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_bms_cpc_fwb">
                    <li>All</li>

                    <li>Attributes</li>

                    <li>Folder Assignments</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Coupon: each change tracking event contains information about an
                  imported coupon and the number of imported coupon codes to which it's
                  related.</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_cms_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_cms_cpc_fwb">
                    <li>All</li>

                    <li>Object creation</li>

                    <li>Attributes</li>

                    <li>Object Deletion</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Customer Group</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_dms_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_dms_cpc_fwb">
                    <li>All</li>

                    <li>Attributes</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Customer List</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_ems_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_ems_cpc_fwb">
                    <li>All</li>

                    <li>Attributes</li>

                    <li>System Preferences</li>

                    <li>Customer List Site Assignments</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Folder</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_fms_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_fms_cpc_fwb">
                    <li>All</li>

                    <li>Attributes</li>

                    <li>Folder Assignments</li>

                    <li>Search Refinement Definitions</li>

                    <li>Attribute Groups</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Inventory list</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_gms_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_gms_cpc_fwb">
                    <li>All</li>

                    <li>Object Creation</li>

                    <li>Object Updates<a name="b2c_viewing_change_history__ul_hms_cpc_fwb"><!-- --></a>
                      <ul id="b2c_viewing_change_history__ul_hms_cpc_fwb">
                        <li>All Updates</li>

                        <li>Attributes</li>

                        <li>Inventory List Site Assignments</li>

                      </ul>

                    </li>

                    <li>Object Deletion</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Job Schedule</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_kms_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_kms_cpc_fwb">
                    <li>Attributes</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Object Definition</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_lms_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_lms_cpc_fwb">
                    <li>All</li>

                    <li>Attributes</li>

                    <li>Attribute Definitions</li>

                    <li>Attribute Groups</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Ordering</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_mms_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_mms_cpc_fwb">
                    <li>All</li>

                    <li>Taxation Preference</li>

                    <li>Basket Preference</li>

                    <li>Tax Jurisdiction</li>

                    <li>Tax Jurisdiction Mapping</li>

                    <li>Tax Class</li>

                    <li>Tax Rate</li>

                    <li>Ordering Preference</li>

                    <li>Shipping Product Fixed/Surcharge Cost</li>

                    <li>Shipping Cost</li>

                    <li>Shipping Method</li>

                    <li>Payment Processor</li>

                    <li>Payment Card</li>

                    <li>Payment Method</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Organization</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_oms_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_oms_cpc_fwb">
                    <li>All</li>

                    <li>Attributes</li>

                    <li>System Preferences</li>

                    <li>Custom Preferences</li>

                    <li>Locale</li>

                    <li>OAuth Provider</li>

                    <li>Search Service Setting</li>

                    <li>Custom Log Setting</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Price Book</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_qms_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_qms_cpc_fwb">
                    <li>All</li>

                    <li>Attributes</li>

                    <li>Price Book Site Assignments</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Product</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_rms_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_rms_cpc_fwb">
                    <li>All</li>

                    <li>Attributes</li>

                    <li>Product Category Assignments</li>

                    <li>Product Options</li>

                    <li>Product Option Bindings</li>

                    <li>Variation Attributes</li>

                    <li>Main Variant Assignments</li>

                    <li>Product Links</li>

                    <li>Product Set Assignments</li>

                    <li>Product Bundle Assignments</li>

                    <li>Recommendations</li>

                    <li>Price Tables</li>

                    <li>Inventory Records</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Product Option</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_ums_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_ums_cpc_fwb">
                    <li>All</li>

                    <li>Attributes</li>

                    <li>Site Assignments</li>

                    <li>Product Option Bindings</li>

                    <li>Product Option Values</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Promotion</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_vms_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_vms_cpc_fwb">
                    <li>All</li>

                    <li>Attributes</li>

                    <li>Promotion Campaign Assignments</li>

                    <li>Promotion A/B test Assignments</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Recommendation</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_wms_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_wms_cpc_fwb">
                    <li>Attributes</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Search Setting</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_xms_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_xms_cpc_fwb">
                    <li>All</li>

                    <li>Attributes</li>

                    <li>Searchable Attributes</li>

                    <li>Search Driven Redirects</li>

                    <li>Stopwords</li>

                    <li>Category Name Exclusions</li>

                    <li>Synonymns</li>

                    <li>Hypernyms</li>

                    <li>Compound Words</li>

                    <li>Common Phrases</li>

                    <li>Suggestion Phrases</li>

                    <li>Suggestion Blocklists</li>

                    <li>Dynamic Sorting Attributes</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Site</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_zms_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_zms_cpc_fwb">
                    <li>All</li>

                    <li>Attributes</li>

                    <li>System Preferences</li>

                    <li>Custom Preferences</li>

                    <li>Catalog Site Assignments</li>

                    <li>Price Book Site Assignments</li>

                    <li>Inventory List Site Assignments</li>

                    <li>Promotion Settings</li>

                    <li>Customer List Site Assignments</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Site URL</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_bns_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_bns_cpc_fwb">
                    <li>Object Creation</li>

                    <li>Object Update<a name="b2c_viewing_change_history__ul_cns_cpc_fwb"><!-- --></a>
                      <ul id="b2c_viewing_change_history__ul_cns_cpc_fwb">
                        <li>All Updates</li>

                        <li>Attributes</li>

                        <li>Settings</li>

                        <li>Locale Mappings</li>

                        <li>Pipeline Aliases</li>

                        <li>Redirects</li>

                        <li>Dynamic Mappings</li>

                        <li>Static Mappings</li>

                        <li>Host Name Aliases</li>

                        <li>Character Replacement Rules</li>

                      </ul>

                    </li>

                    <li>Object Deletion</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Slot Configuration</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_fns_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_fns_cpc_fwb">
                    <li>All</li>

                    <li>Attributes</li>

                    <li>Slot Configuration Campaign Assignments</li>

                    <li>Slot Configuration A/B test Assignments</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Sorting Rule</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_gns_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_gns_cpc_fwb">
                    <li>All</li>

                    <li>Attributes</li>

                    <li>Storefront Sorting Options</li>

                    <li>Sorting Rule Campaign Assignments</li>

                    <li>Sorting Rule A/B test Assignments</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Sourcecode Group</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_ins_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_ins_cpc_fwb">
                    <li>All</li>

                    <li>Attributes</li>

                    <li>Sourcecode Assignments</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Store</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_jns_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_jns_cpc_fwb">
                    <li>Attributes</li>

                  </ul>
                </td>

              </tr>
              <tr class="">
                <td data-label="Object type" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e134 ">Variation Attribute</td>

                <td data-label="Update actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d139515e137 "><a name="b2c_viewing_change_history__ul_kns_cpc_fwb"><!-- --></a>
                  <ul id="b2c_viewing_change_history__ul_kns_cpc_fwb">
                    <li>All</li>

                    <li>Attributes</li>

                    <li>Variation Attribute Values</li>

                    <li>Variation Attribute Bindings</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>
6. To restrict the changes to only those performed by a job, enter a job ID in Object ID.
7. To restrict the changes to only those performed by a user, enter a user ID in User.
8. To specify a date range in the From and To fields, enter a date in the specified format in each field or click **...** to select date from the calendar. Also, you can specify a time.
9. Click **Find**.
    
    B2C Commerce returns a search result with zero or more changes.
10. Click a summary line.
    
    Individual changes appear in a table. Each row in the table represents a single change event―a creation event, update event, or deletion event. See the exact time when the change occurred.
11. Click the **Show Details** link to see a JSON representation of the object after the change occurred.
    
    Use a text comparison tool to compare two JSON representations of the same object and identify the exact nature of the change.

#### See Also

- [Configure Change History Preferences for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_change_history_preferences.htm&release=264.0.0&type=5 "You control change history settings across the organization. Because there are potentially many events, filter events using various criteria, such as by user, object type, or date.")
- [Change History](https://help.salesforce.com/s/articleView?id=cc.b2c_change_history.htm&release=264.0.0&type=5 "Configure which B2C Commerce objects you want to track, and view the change history on staging and production instances. For each object, see when it was created, updated, or deleted.")