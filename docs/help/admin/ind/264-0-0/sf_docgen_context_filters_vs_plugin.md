---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ae82f62f981b06bd1a4f90a0f597aa8bdedfc71ad07dbf69fcbc30a0034b9d15
title: Using a Context Filter Versus a Transform Plug-In for Document Generation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_docgen_context_filters_vs_plugin.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_docgen_context_filters_vs_plugin.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e232ccc092539ffe661bd1fb09276bd4241650b604323c2de05f38946c75214e
description: Understand when to use a context filter or a transform plug-in in document generation.
products:
  - Salesforce Document Generation
release: "264"
---
# Using a Context Filter Versus a Transform Plug-In for Document Generation

Understand when to use a context filter or a transform plug-in in document generation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:33.33333333333333%">
        <col style="width:66.66666666666666%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8351e69">Feature</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d8351e72">Actions</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8351e69 ">
            <p>Context filter</p>
            <p style="margin-bottom:0;">See
              <a href="https://help.salesforce.com/s/articleView?id=ind.sf_docgen_context_filters.htm&amp;release=264.0.0&amp;type=5" title="Document generation often pulls data from complex models that return more records than a document requires. To exclude irrelevant data, use filters to control which data the context service fetches before generating a document. When you add a filter to a template, document generation applies the filter every time a document is rendered.">Context Filters for Document Generation</a>
            </p>
          </td>

          <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d8351e72 ">
            <ul>
              <li>Filter records</li>

              <li>Sort records</li>

              <li>Limit records</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d8351e69 ">
            <p>Transform plug-in</p>
            <p style="margin-bottom:0;">See <a href="https://help.salesforce.com/s/articleView?id=ind.sf_docgen_transform_plugin.htm&amp;release=264.0.0&amp;type=5" title="Reshape and enrich token data before document generation by using a transform plug-in to apply Apex logic. You can build hierarchies, group related records, or perform custom calculations that the context service alone can’t handle. You can use a transform plug-in in conjunction with a context filter. Document generation applies the template’s context filter before running the transform plug-in.">Transform Token Data with Context Service for Document Generation</a></p>
          </td>

          <td data-label="Actions" class="slds-cell-wrap" style="vertical-align:top;" headers="d8351e72 ">
            <ul>
              <li>Group related records into logical sets</li>

              <li>Build hierarchies, such as product bundles</li>

              <li>Perform custom calculations on token values</li>

              <li>Reshape token data</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>