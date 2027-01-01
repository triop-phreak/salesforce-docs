---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c14ebd468cc954cc7ab3ab3555491e5289648f158d6cc5bbf8a00038c7ec06e0
title: Available Utility Functions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_sitemap_available_utility_functions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_available_utility_functions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce73468ec417dee327115d56a23ce3bcc2265e83f5e16b882fe1e39b930f1296
description: Though the SalesforceInteractions.mcis namespace is removed in Salesforce Personalization, many other utility functions remain available through other namespaces. These utility objects and their methods work the same way in both SDKs.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Available Utility Functions

Though the SalesforceInteractions.mcis namespace is removed in Salesforce Personalization, many other utility functions remain available through other namespaces. These utility objects and their methods work the same way in both SDKs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98036e38">Utility Function</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98036e41">Utilities</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d98036e44">Salesforce Personalization Replacement</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Utility Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d98036e38 ">Data extraction helpers (resolvers) for sitemap configurations</td>

          <td data-label="Utilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d98036e41 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SalesforceInteractions.resolvers.fromSelector('.product-name')
SalesforceInteractions.resolvers.fromSelectorAttribute('.product', 'data-id')
SalesforceInteractions.resolvers.fromSelectorMultiple('.breadcrumb li')
SalesforceInteractions.resolvers.fromSelectorAttributeMultiple('.images img', 'src')
SalesforceInteractions.resolvers.fromItemProp('name')
SalesforceInteractions.resolvers.fromMeta('og:title')
SalesforceInteractions.resolvers.fromWindow('dataLayer.product.id')
SalesforceInteractions.resolvers.fromJsonLd('product.sku')
SalesforceInteractions.resolvers.fromCanonical()
SalesforceInteractions.resolvers.fromHref()
SalesforceInteractions.resolvers.buildCategoryId('.breadcrumb a', startIndex, excludeLast)
</code></pre>
          </td>

          <td data-label="Salesforce Personalization Replacement" class="slds-cell-wrap" style="vertical-align:top;" headers="d98036e44 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>document.addEventListener(SalesforceInteractions.CustomEvents.OnEventSend, callback);</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Utility Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d98036e38 ">Asynchronous resolution</td>

          <td data-label="Utilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d98036e41 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SalesforceInteractions.util.*</code></pre>
          </td>

          <td data-label="Salesforce Personalization Replacement" class="slds-cell-wrap" style="vertical-align:top;" headers="d98036e44 ">
            <p>No direct equivalent. </p>
            <p style="margin-bottom:0;">Use Web Personalization Manager and sitemap transformers
              to handle personalization responses.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Utility Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d98036e38 ">DOM observation</td>

          <td data-label="Utilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d98036e41 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SalesforceInteractions.DisplayUtils.*</code></pre>
          </td>

          <td data-label="Salesforce Personalization Replacement" class="slds-cell-wrap" style="vertical-align:top;" headers="d98036e44 ">
            <p>Use the callback function.
            </p>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SalesforceInteractions.listener('click', '.button', () =&gt; {
  SalesforceInteractions.sendEvent({ ... });
});
</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Utility Function" class="slds-cell-wrap" style="vertical-align:top;" headers="d98036e38 ">Cash DOM</td>

          <td data-label="Utilities" class="slds-cell-wrap" style="vertical-align:top;" headers="d98036e41 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SalesforceInteractions.cashDom().*</code></pre>
          </td>

          <td data-label="Salesforce Personalization Replacement" class="slds-cell-wrap" style="vertical-align:top;" headers="d98036e44 ">&nbsp;</td>

        </tr>
      </tbody>
    </table>