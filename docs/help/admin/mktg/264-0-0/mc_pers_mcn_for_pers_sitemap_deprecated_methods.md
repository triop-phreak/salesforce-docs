---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ec83ef48b8ae9b7e827a3994076f8fa528579f851d11efa62b3470a61112d262
title: Deprecated Methods
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_sitemap_deprecated_methods.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_deprecated_methods.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a2ee04f4afe09225e8a324a888da948554c81176aed7fab9c7dc6284b3e5282
description: Certain methods that exist in the Marketing Cloud Personalization SDK aren’t included in the Data 360 SDK, because they aren’t used by Salesforce Personalization. Use this reference to determine what to use instead.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Deprecated Methods

Certain methods that exist in the Marketing Cloud Personalization SDK aren’t included in the Data 360 SDK, because they aren’t used by Salesforce Personalization. Use this reference to determine what to use instead.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52352e38">Deprecated Marketing Cloud Personalization Method</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52352e41">Method Code Example</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52352e44">Salesforce Personalization Replacement</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Deprecated Marketing Cloud Personalization Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d52352e38 "><code>Evergage.addEventListener()</code></td>

          <td data-label="Method Code Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d52352e41 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>Evergage.addEventListener(callback);</code></pre>
          </td>

          <td data-label="Salesforce Personalization Replacement" class="slds-cell-wrap" style="vertical-align:top;" headers="d52352e44 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>document.addEventListener(SalesforceInteractions.CustomEvents.OnEventSend, callback);</code></pre>
          </td>

        </tr>
        <tr class="">
          <td data-label="Deprecated Marketing Cloud Personalization Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d52352e38 "><code>Evergage.addResponseListener()</code></td>

          <td data-label="Method Code Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d52352e41 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>Evergage.addResponseListener(callback);</code></pre>
          </td>

          <td data-label="Salesforce Personalization Replacement" class="slds-cell-wrap" style="vertical-align:top;" headers="d52352e44 ">
            <p>No direct equivalent. </p>
            <p style="margin-bottom:0;">Use Web Personalization Manager and sitemap
              transformers to handle personalization responses.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Deprecated Marketing Cloud Personalization Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d52352e38 "><code>listener()</code> method with <code>ListenerOptions</code>
            object</td>

          <td data-label="Method Code Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d52352e41 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SalesforceInteractions.listener('click', '.button', { 
  user: {},
});
</code></pre>
          </td>

          <td data-label="Salesforce Personalization Replacement" class="slds-cell-wrap" style="vertical-align:top;" headers="d52352e44 ">
            <p>Use the callback function.
            </p>
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code>SalesforceInteractions.listener('click', '.button', () =&gt; {
  SalesforceInteractions.sendEvent({ ... });
});
</code></pre>
          </td>

        </tr>
      </tbody>
    </table>