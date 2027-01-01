---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e34e7bc8a9cd2b132f2ac083a259ffd124a852cb0cb3b2affea2e612fea87814
title: Troubleshoot Salesforce Catalog Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_sf_catalog_troubleshooting.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_sf_catalog_troubleshooting.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7ed4f2c000f788f52f466434dbbda6d7c68881afc0b23be69a7a71afd5b15401
description: Diagnose and fix the most common issues when setting up Salesforce Catalog.
products:
  - Data 360
release: "264"
---
# Troubleshoot Salesforce Catalog Errors

Diagnose and fix the most common issues when setting up Salesforce Catalog.

Salesforce Catalog automatically creates and manages a set of underlying objects to build and maintain your data catalog—including connectors, data streams, data lake objects, data model objects, and their field mappings. To maintain the integrity of your catalog, don't directly modify these system-managed objects.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35159e40">Error</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35159e43">Troubleshooting Suggestions</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d35159e40 ">Failure during metadata ingestion and processing.</td>

          <td data-label="Troubleshooting Suggestions" class="slds-cell-wrap" style="vertical-align:top;" headers="d35159e43 ">
            <ul>
              <li>Wait for <span>Data 360</span> to automatically refresh.</li>

              <li>Contact Salesforce Customer Support for a reset if the failure persists.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d35159e40 ">Catalog refresh error.</td>

          <td data-label="Troubleshooting Suggestions" class="slds-cell-wrap" style="vertical-align:top;" headers="d35159e43 ">
            <ul>
              <li>Wait for <span>Data 360</span> to run an automatic refresh. In the case of
                a refresh failure, <span>Data 360</span> retries an automatic refresh.</li>

              <li>Contact Salesforce Customer Support for a reset if the failure persists.</li>

            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Error" class="slds-cell-wrap" style="vertical-align:top;" headers="d35159e40 ">Metadata Grounding Model Context Protocol (MCP) queries don't return any
            results.</td>

          <td data-label="Troubleshooting Suggestions" class="slds-cell-wrap" style="vertical-align:top;" headers="d35159e43 ">
            <ul>
              <li>After you enable Salesforce Catalog, <span>Data 360</span> runs a full
                metadata extraction and ingestion. After which a search index is built. This
                process can take time to complete depending on the size of the data.</li>

              <li>Contact Salesforce Customer Support for a reset if the failure persists.</li>

            </ul>
          </td>

        </tr>
      </tbody>
    </table>