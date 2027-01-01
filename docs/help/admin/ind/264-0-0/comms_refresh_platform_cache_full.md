---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c541a7b614be47c631296e2661ad7699006ff7b875974406a8e3cba3f900b11
title: Refresh Platform Cache (Full)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_refresh_platform_cache_full.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_refresh_platform_cache_full.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a8191da100aba5f7dafb16e43f3ce7ca7932b503dc14f9740c0ae9252f47382
description: This job copies product hierarchy data to the platform cache and rebuilds the product attribute cache.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Refresh Platform Cache (Full)

This job copies product hierarchy data to the platform cache and rebuilds the product attribute cache.

You can run this job with or without price list filters. When you run the full job after selecting one or more price lists, the job copies the product hierarchy data and rebuilds the attribute cache for the selected price lists. When you run the job without selecting any price lists, it copies the product hierarchy data and rebuilds the product attributes for all price books.

Run the Product Hierarchy Maintenance job before running Refresh Platform Cache (Full) in order for changes in product bundles to be reflected in your implementation. See [Product Hierarchy Maintenance](https://help.salesforce.com/s/articleView?id=ind.comms_product_hierarchy_maintenance.htm&release=264.0.0&type=5 "This job builds a streamlined version of the product hierarchies in the Data Store sObjects, enabling the (formerly ) and Refresh Platform Cache (Incremental) jobs to use the hierarchy data.").

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d330760e45">Applies to </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d330760e48">Winter `23 and later releases</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d330760e45 ">
            <p style="margin-bottom:0;">Apex Name</p>
          </td>

          <td data-label="Winter `23 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d330760e48 ">
            <p>
              <span class="apiname">ProductHierarchyBatchProcessor</span>
            </p>
            <p style="margin-bottom:0;">
              <span class="apiname">ProductAttributesBatchProcessor</span>
            </p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d330760e45 ">
            <p style="margin-bottom:0;">Where to Run This Job</p>
          </td>

          <td data-label="Winter `23 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d330760e48 ">CMT Administration Tab</td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d330760e45 ">
            <p style="margin-bottom:0;">Risks of Running This Job</p>
          </td>

          <td data-label="Winter `23 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d330760e48 ">
            <p>HIGH RISK</p>
            <p>Can cause orders to fail in a live production environment.</p>
            <p>Because this job includes price books that Industries Communications doesn't use, it can take longer to complete if you have more price books. The time for completing this job run can vary. You can exclude price books that aren't Industries Communications by running the following code:</p>
            <ol>
              <li>
                <p>From <strong class="uicontrol">Setup</strong>, click <strong class="uicontrol">Developer Console.</strong>
                </p>
              </li>

              <li>
                <p>From the <strong class="uicontrol">Debug</strong> menu, click <strong class="uicontrol">Open Execute Anonymous Window</strong>.</p>
              </li>

              <li>
                <p>Enter the appropriate code, and click <strong class="uicontrol">Execute</strong>.</p>
              </li>

              <li>
                <p>Enter the price book ID, attribute assignment ID, or product ID.</p>
              </li>

            </ol>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>Map&lt;String, Object&gt; input = new Map&lt;String, Object&gt;{'methodName' =&gt; 'refreshPriceBook', 'priceBookId' =&gt; 'price book ID'};

vlocity_cmt.TelcoAdminConsoleController controllerClass = new vlocity_cmt.TelcoAdminConsoleController();

controllerClass.setParameters(JSON.serialize(input));

controllerClass.invokeMethod();</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d330760e45 ">
            <p style="margin-bottom:0;">When Not to Run This Job</p>
          </td>

          <td data-label="Winter `23 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d330760e48 ">
            <p>Avoid running this job in a production environment outside of scheduled downtimes because of the risks.</p>
            <p style="margin-bottom:0;">You can run this job in a production environment during off-peak hours or planned downtime. This job can take a long time to run, as noted in the Risks of Running This Job section. The order capture is inconsistent if this job is run when the production environment is in use.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d330760e45 ">
            <p style="margin-bottom:0;">When to Run This Job</p>
          </td>

          <td data-label="Winter `23 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d330760e48 ">
            <p style="margin-bottom:0;">After changing product bundles, product cardinality, or attributes in the Vlocity Product Designer.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Applies to" class="slds-cell-wrap" style="vertical-align:top;" headers="d330760e45 ">
            <p style="margin-bottom:0;">More Information</p>
          </td>

          <td data-label="Winter `23 and later releases" class="slds-cell-wrap" style="vertical-align:top;" headers="d330760e48 ">
            <p>If you see the error message <samp class="msgph">Too many query rows: 50001</samp> when you run this job, go to <strong class="uicontrol">Vlocity CMT Administration &gt; CPQ Configuration Setup</strong>, and set <strong class="uicontrol">CacheEnabled</strong> to <kbd>False</kbd>. By default, this custom setting is set to <kbd>True</kbd>. The issue appears when the number of entries in a pricebook exceeds certain limits.</p>
            <p>The Refresh Pricebook job runs on all products of an active price book. It doesn’t filter Salesforce Industries products.</p>
            <p>The Refresh Pricebook job calls two jobs to:</p>
            <ul>
              <li>
                <p>Copy the product hierarchies in the data store to the org cache in the platform cache for every product bundle.</p>
              </li>

              <li>
                <p>Copy filterable product attributes to the sObject cache that stores filterable attributes.</p>
              </li>

            </ul>
            <p>If the Refresh Pricebook job can’t refresh one of the price books, the job moves to the next price book. It notifies you if refreshing any of the price books fails.</p>
            <p>Starting in the Winter '18 release, this job (formerly Refresh Pricebook) is available in the Maintenance Jobs list in the CMT Administration screen. For instructions on how to use this job in earlier releases, see <a href="https://help.salesforce.com/s/articleView?id=ind.comms_refreshing_the_price_book_in_winter__18_and_later.htm&amp;release=264.0.0&amp;type=5" title="Refresh your price book depending on which release you are using.">Refresh the Price Book</a>.</p>
            <p>You can use the following Apex method to programmatically run the Product Hierarchy Maintenance, Clear Managed Platform Cache, and Refresh Platform Cache jobs in sequence:</p>
            <p>
              <code>CMTAdminJobService.startProductHierarchyMaintenanceJob(pricebookId)</code>
            </p>
            <p>To run these jobs on all price books, substitute <kbd>null</kbd> for the price book ID.</p>
            <p>If you see the <samp class="msgph">Too many DML rows: nnnn</samp> error message, increase the value of the PriceBookRefreshBatchSize configuration setting to eliminate it next time you run this job.</p>
            <p style="margin-bottom:0;">You can configure the ProductAttributesBatchProcessorSize and
              ProductHierarchyBatchProcessorSize configuration settings to avoid exceeding
              Salesforce governor limits. See <a href="https://help.salesforce.com/s/articleView?id=ind.comms_t_cpq_configuration_settings_reference_148927.htm&amp;release=264.0.0&amp;type=5" title="​Salesforce Industries Communications, Media, and Energy includes these custom settings that control many configure, price, quote (CPQ) features and behaviors.">CPQ Configuration Settings Reference</a></p>
          </td>

        </tr>
      </tbody>
    </table>