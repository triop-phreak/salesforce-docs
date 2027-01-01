---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2fe8453af45abb6a5c107f311defc4215dcdf019ab9e9764cbd90359ea4935a8
title: Custom Settings for Relationship Graphs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_admin_t_custom_settings_for_relationship_graphs_31948.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_admin_t_custom_settings_for_relationship_graphs_31948.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 109e9940383d4f444a3e411e4460860822acaf5b3fedc7b9095c58d1decacb53
description: Relationship Graph custom settings affect caching, nodes and degrees on the graph, logging, and performance.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Custom Settings for Relationship Graphs

Relationship Graph custom settings affect caching, nodes and degrees on the graph, logging, and performance.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Relationship Graph Custom Settings">
      <colgroup>
        <col>
        <col>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196240e37">
            <p style="margin-bottom:0;">Name</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196240e43">
            <p style="margin-bottom:0;">Description</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196240e49">
            <p style="margin-bottom:0;">Data Type</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d196240e55">
            <p style="margin-bottom:0;">Default Value</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e37 ">
            <p style="margin-bottom:0;">CacheEnabled</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e43 ">
            <p style="margin-bottom:0;">Specifies whether metadata caching is enabled for
              Relationship Graphs.</p>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e49 ">
            <p style="margin-bottom:0;">Boolean</p>
          </td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e55 ">
            <p style="margin-bottom:0;">false</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e37 ">
            <p style="margin-bottom:0;">CachePartitionName</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e43 ">
            <p style="margin-bottom:0;">Specifies the name of the Platform Cache partition
              to which Relationship Graph metadata is cached. The default is
              VlocityMetadata. See Allocate
              Space in the Platform Cache Partitions. </p>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e49 ">
            <p style="margin-bottom:0;">String</p>
          </td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e55 ">
            <p style="margin-bottom:0;">VlocityMetadata</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e37 ">
            <p style="margin-bottom:0;">CacheTimeToLive</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e43 ">
            <p style="margin-bottom:0;">Specifies how many seconds metadata remains in the
              cache. The default, 18000, is equivalent to five hours.</p>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e49 ">
            <p style="margin-bottom:0;">Integer</p>
          </td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e55 ">
            <p style="margin-bottom:0;">18000</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e37 ">
            <p style="margin-bottom:0;">GraphServiceLogs</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e43 ">
            <p style="margin-bottom:0;">If True, enables logging for the graph API.</p>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e49 ">
            <p style="margin-bottom:0;">Boolean</p>
          </td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e55 ">
            <p style="margin-bottom:0;">false</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e37 ">
            <p style="margin-bottom:0;">RGNumOfNodes</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e43 ">
            <p style="margin-bottom:0;">Default for the maximum number of nodes in the
              Vlocity
              Graph Component EditorUse the Vlocity Graph Component
              Editor.</p>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e49 ">
            <p style="margin-bottom:0;">Integer</p>
          </td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e55 ">
            <p style="margin-bottom:0;">100</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e37 ">
            <p style="margin-bottom:0;">RGNumOfDegrees</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e43 ">
            <p style="margin-bottom:0;">Default for the maximum number of relationship
              degrees in the Vlocity
              Graph Component EditorUse the Vlocity Graph Component
              Editor.</p>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e49 ">
            <p style="margin-bottom:0;">Integer</p>
          </td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e55 ">
            <p style="margin-bottom:0;">5</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e37 ">
            <p style="margin-bottom:0;">RGSoqlMargin</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e43 ">
            <p style="margin-bottom:0;">Maximum number of SOQL queries per graph request
              as a fraction of the maximum allowed. Allowed values are greater
              than 0 and less than 1.</p>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e49 ">
            <p style="margin-bottom:0;">Decimal</p>
          </td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e55 ">
            <p style="margin-bottom:0;">0.9</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e37 ">
            <p style="margin-bottom:0;">RGCpuTimeMargin</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e43 ">
            <p style="margin-bottom:0;">Maximum amount of CPU time per graph request as a
              fraction of the maximum allowed. Allowed values are greater than 0
              and less than 1.</p>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e49 ">
            <p style="margin-bottom:0;">Decimal</p>
          </td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e55 ">
            <p style="margin-bottom:0;">0.6</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Name" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e37 ">
            <p style="margin-bottom:0;">RGHeapSizeMargin</p>
          </td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e43 ">
            <p style="margin-bottom:0;">Maximum heap size per graph request as a fraction
              of the maximum allowed. Allowed values are greater than 0 and less
              than 1.</p>
          </td>

          <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e49 ">
            <p style="margin-bottom:0;">Decimal</p>
          </td>

          <td data-label="Default Value" class="slds-cell-wrap" style="vertical-align:top;" headers="d196240e55 ">
            <p style="margin-bottom:0;">0.6</p>
          </td>

        </tr>
      </tbody>
    </table>