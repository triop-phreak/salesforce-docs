---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 473cb86fed1df160094ea46df7de9262712ecd9c22538be4144bfa67f44b5d15
title: Removed Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_sitemap_removed_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_removed_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b9aafc00abc38b85cfbeff10e42692de2bd52ef2d1b1b6ae7b7f5ed844d49e7f
description: These Marketing Cloud Personalization Web SDK features were removed from the Data 360 Web SDK. They have no direct equivalent in Salesforce Personalization.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Removed Features

These Marketing Cloud Personalization Web SDK features were removed from the Data 360 Web SDK. They have no direct equivalent in Salesforce Personalization.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88136e36">Removed Marketing Cloud Personalization Feature</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d88136e39">Data 360 Web SDK Resolution</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Removed Marketing Cloud Personalization Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e36 "><code>SalesforceInteractions.mcis</code> namespace</td>

          <td data-label="Data 360 Web SDK Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e39 "><a name="mc_pers_mcn_for_pers_sitemap_removed_features__ul_ydq_q1n_yhc"><!-- --></a>
            <ul id="mc_pers_mcn_for_pers_sitemap_removed_features__ul_ydq_q1n_yhc">
              <li>For data extraction, use <code>SalesforceInteractions.resolvers.*</code>
                (works in both SDKs)</li>

              <li>For asynchronous conditions, use
                <code>SalesforceInteractions.util.resolveWhenTrue</code> (works in both
                SDKs)
              </li>

              <li>For DOM observation, use <code>SalesforceInteractions.DisplayUtils.*</code>
                (works in both SDKs)</li>

              <li>Replace <code>mcis.*</code> utility calls with standard JavaScript (or the
                equivalent resolver)</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Removed Marketing Cloud Personalization Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e36 "><code>mcis.getContentZoneSelector()</code></td>

          <td data-label="Data 360 Web SDK Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e39 ">Define zone selectors in the code.</td>

        </tr>
        <tr class="">
          <td data-label="Removed Marketing Cloud Personalization Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e36 "><code>mcis.getCampaignResponses()</code></td>

          <td data-label="Data 360 Web SDK Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e39 ">We recommend using Web Personalization Manager (WPM) and sitemap transformers.
            For programmatic access, use <code>Personalization.fetch()</code>.</td>

        </tr>
        <tr class="">
          <td data-label="Removed Marketing Cloud Personalization Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e36 "><code>Evergage.getCampaignResponses()</code></td>

          <td data-label="Data 360 Web SDK Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e39 ">We recommend using Web Personalization Manager (WPM) and sitemap transformers.
            For programmatic access, use <code>Personalization.fetch()</code>.</td>

        </tr>
        <tr class="">
          <td data-label="Removed Marketing Cloud Personalization Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e36 "><code>mcis.getSdkConfig()</code></td>

          <td data-label="Data 360 Web SDK Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e39 ">Store configuration reference at initialization.</td>

        </tr>
        <tr class="">
          <td data-label="Removed Marketing Cloud Personalization Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e36 "><code>mcis.sendStat()</code></td>

          <td data-label="Data 360 Web SDK Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e39 ">Use <code>sendEvent()</code> with the appropriate interaction.</td>

        </tr>
        <tr class="">
          <td data-label="Removed Marketing Cloud Personalization Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e36 "><code>mcis.buildLineItemFromPageState()</code></td>

          <td data-label="Data 360 Web SDK Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e39 ">Build line items manually.</td>

        </tr>
        <tr class="">
          <td data-label="Removed Marketing Cloud Personalization Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e36 "><code>mcis.extractFirstGroup()</code></td>

          <td data-label="Data 360 Web SDK Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e39 ">Use standard <code>regex: str.match(regex)?.[1]</code></td>

        </tr>
        <tr class="">
          <td data-label="Removed Marketing Cloud Personalization Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e36 "><code>mcis.getLastPathComponentWithoutExtension()</code></td>

          <td data-label="Data 360 Web SDK Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e39 ">Parse the URL path manually.</td>

        </tr>
        <tr class="">
          <td data-label="Removed Marketing Cloud Personalization Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e36 "><code>mcis.getParameterByName()</code></td>

          <td data-label="Data 360 Web SDK Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e39 ">Use <code>URLSearchParams</code> API.</td>

        </tr>
        <tr class="">
          <td data-label="Removed Marketing Cloud Personalization Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e36 "><code>Evergage.getVersion()</code></td>

          <td data-label="Data 360 Web SDK Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e39 ">N/A</td>

        </tr>
        <tr class="">
          <td data-label="Removed Marketing Cloud Personalization Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e36 "><code>Evergage.configure()</code></td>

          <td data-label="Data 360 Web SDK Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e39 ">Use the <code>init()</code> method.</td>

        </tr>
        <tr class="">
          <td data-label="Removed Marketing Cloud Personalization Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e36 "><code>Evergage.runSpecificConfig()</code></td>

          <td data-label="Data 360 Web SDK Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e39 ">Use <code>initSitemap()</code>.</td>

        </tr>
        <tr class="">
          <td data-label="Removed Marketing Cloud Personalization Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e36 "><code>Evergage.getCurrentPage()</code></td>

          <td data-label="Data 360 Web SDK Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e39 ">Use <code>getSitemapResult()</code>.</td>

        </tr>
        <tr class="">
          <td data-label="Removed Marketing Cloud Personalization Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e36 "><code>ItemAction</code> enum</td>

          <td data-label="Data 360 Web SDK Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e39 ">Use interaction name enums. For example, replace <code>ItemAction</code>
            usage with <code>CatalogObjectInteractionName</code>,
            <code>CartInteractionName</code>, or
            <code>OrderInteractionName</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Removed Marketing Cloud Personalization Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e36 "><code>ItemType</code> enum</td>

          <td data-label="Data 360 Web SDK Resolution" class="slds-cell-wrap" style="vertical-align:top;" headers="d88136e39 ">Use string literals (for example, <code>Product</code> or
            <code>Article</code>) in<code> interaction.catalogObject.type</code>
          </td>

        </tr>
      </tbody>
    </table>