---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: aeb5f3bf7fa18674e996939eef0adddde0cdc58b9e755393dad17fba7b16e08b
title: Sitemap Namespace Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_pers_mcn_for_pers_sitemap_namespace_settings.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_pers_mcn_for_pers_sitemap_namespace_settings.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b13320c05437c9dde5a6a6ef8fe4c2b187570728e31eda90ddcf39aa703ad282
description: When modifying the sitemap, keep these namespace and global object settings in mind.
products:
  - Marketing
  - Salesforce Personalization
release: "264"
---
# Sitemap Namespace Settings

When modifying the sitemap, keep these namespace and global object settings in mind.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87215e36">Sitemap Version</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d87215e39">Namespace Settings</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Sitemap Version" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d87215e36 ">Marketing Cloud Personalization Web SDK</td>

          <td data-label="Namespace Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d87215e39 ">Primary namespace = <code>window.SalesforceInteractions</code></td>

        </tr>
        <tr class="">
          <td data-label="Namespace Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d87215e39 ">Legacy Evergage namespace = <code>window.Evergage</code></td>

        </tr>
        <tr class="">
          <td data-label="Namespace Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d87215e39 ">MCIS module with helper utilities =
            <code>window.SalesforceInteractions.mcis</code>
          </td>

        </tr>
        <tr class="">
          <td data-label="Sitemap Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d87215e36 ">Data 360 Web SDK</td>

          <td data-label="Namespace Settings" class="slds-cell-wrap" style="vertical-align:top;" headers="d87215e39 ">Primary namespace only = <code>window.SalesforceInteractions</code></td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_personalization-264-0-0-production-enus/b5be9b50-299e-41ec-8b38-c777c2161c32/images/icon_note.png)

Note

The legacy Evergage namespace is deprecated but available. The `window.Evergage` setting in the sitemap triggers deprecation warnings.

Make sure to search for and replace any hardcoded references to mcis in the Data 360 sitemap (for example, `SalesforceInteractions.mcis`). The acronym MCIS refers to “Marketing Cloud Interaction Studio”.