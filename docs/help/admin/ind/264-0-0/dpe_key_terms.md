---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 616d3988d2f15caf7a1a4e9da0dae545d283b312b7b0b516d3b09af0e2cbd857
title: Data Processing Engine Key Terms
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/dpe_key_terms.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.dpe_key_terms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c54387579c90f061bdf0920b45b80694d3c145249d01510e4c9f101cef1c9b4e
description: Browse through this collection of terms, key objects, and key concepts. This collection is designed to give admins, designers, and developers a clear and consistent understanding of concepts to navigate the Data Processing Engine landscape.
products:
  - Cross Cloud
release: "264"
---
# Data Processing Engine Key Terms

Browse through this collection of terms, key objects, and key concepts. This collection is designed to give admins, designers, and developers a clear and consistent understanding of concepts to navigate the Data Processing Engine landscape.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.dpe_editions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported editions and availability for Data Processing Engine (DPE).">View supported editions</a>.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-data_processing_engine-264-0-0-production-enus/9c385009-c11d-4c90-b3f0-c3637b8fae10/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations. 

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.173913043478258%">
          <col style="width:72.82608695652173%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5281e66">Term</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5281e69">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Activation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">Marking a Data Processing Engine definition as ready to run.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Batch Job</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">A scheduled Data Processing Engine definition that processes a large volume of
              data or performs a series of tasks without requiring user interaction. The jobs are
              typically run in the background and can include tasks such as data transformation,
              data loading, and report generation.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Batch Job Part</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">A smaller, manageable segment of a larger batch job.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Calculated insight object (CIO)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">A data model object that's created when a calculated insight is processed. You
              can view CIOs in the Data Explorer. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_objects.htm&amp;language=en_US" target="_blank">Data Objects in Data 360</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Composite Writeback</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">The method of grouping related records from different writeback nodes and
              writing them back in a single operation, at run time. This method makes sure that
              the data remains consistent and prevents partial updates that can lead to data
              corruption.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">CRM Analytics</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">A data analysis and visualization service for Salesforce CRM that provides
              actionable insights and AI-driven analytics in the user's workflow. See <a href="https://help.salesforce.com/s/articleView?id=analytics.bi.htm&amp;language=en_US" target="_blank">CRM Analytics</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 "><span>Data 360</span></td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">A product used to organize and unify data across Salesforce and other external
              data sources. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud.htm&amp;language=en_US" target="_blank">About Salesforce Data 360</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Data source</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">
              <p>The data that needs to be transformed. Data sources can be standard or custom
                objects, <span>Data 360</span> objects, or Analytics datasets. Depending on the Data Processing
                Engine runtime that you select when you create a definition, you can select the
                source type for data source node. You can select these data source types.</p><a name="dpe_key_terms__ul_iq2_zqg_rdc"><!-- --></a>
              <ul id="dpe_key_terms__ul_iq2_zqg_rdc">
                <li>Salesforce Objects: Standard objects such as Account, Contact, and Lead and
                  custom objects that you can create to meet specific business needs.</li>

                <li>Analytics Datasets: Data from CRM Analytics datasets.</li>

                <li>External Data Sources: Data that can be sourced from external databases or
                  systems by using APIs, CSV files, or third-party integrations.</li>

                <li><span>Data 360</span> Objects: Data Model Objects (DMO), Data Lake Objects (DLO), and
                  Calculated Insights Objects (CIO).</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Data space</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">A governance feature in <span>Data 360</span> that helps administrators create logical
              partitions to organize data. These partitions help segregate data, metadata, and
              processes into categories such as brand, region, and department. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dataspaces.htm&amp;language=en_US" target="_blank">Data Spaces</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Data stream</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">The connection and associated data ingested in <span>Data 360</span>. Data streams enable
              the import of data from multiple sources, such as APIs, files, and emails.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Data lake object (DLO) </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">Storage containers within the data lake for the data ingested into all data
              streams within <span>Data 360</span>. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_objects.htm&amp;language=en_US" target="_blank">Data Objects in Data 360</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Data model object (DMO)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">A grouping of data created from data streams, insights, and other sources. DMOs
              can be standard or custom, based on business need. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_lake_objects.htm&amp;language=en_US" target="_blank">Data Objects in Data 360</a>.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Definition</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">Specifies what data must be processed, how the data must be processed, and
              where the processed results must be stored. A Data Processing Engine definition must
              include the source data, the processing logic, and the destination where the results
              must be saved.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Failed records</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">A record that wasn't processed properly during a batch job. The failure can
              occur due to various reasons such as field validation errors, data type mismatch,
              and missing required fields.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Failed records file</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">The file that captures the records that weren't successfully processed during a
              batch job. Use this file to investigate and troubleshoot the errors or issues in
              data entries.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Field mapping</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">The process of defining how the data fields from a source node correspond to
              the fields in a target object.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Nodes</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">
              <p>These are the building blocks of a definition used to configure data sources,
                data transformation logic, and writeback targets.</p>
              <ul>
                <li>Data source nodes: Help you select the sources of data that the definition
                  must transform.</li>

                <li>Transformation nodes: Help you configure a logical set of transformations
                  steps that decide how data is filtered, grouped, aggregated, and used to
                  calculate formulas.</li>

                <li>Writeback nodes: Help you decide that the target locations where the
                  transformed results write back to.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Output records</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">The processed records that are written to the target object when a Data
              Processing Engine definition is run.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Recipe</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">Set of instructions that tells Data Processing Engine how to process and
              transform data from various Salesforce objects and potentially external
              sources.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Related objects</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">The objects that are related to each other via a lookup, master-detail, or
              many-to-many relationships.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Related fields</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">The fields that link the records of two or more related objects.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Related field mapping</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">
              <p>Mapping fields between the related objects in an org. Use related mapping
                to:</p><a name="dpe_key_terms__ul_dxm_v23_tdc"><!-- --></a>
              <ul id="dpe_key_terms__ul_dxm_v23_tdc">
                <li>Map fields between parent and child objects such as Accounts and Contacts in a
                  parent-child relationship.</li>

                <li>Map fields that reference other objects through lookup fields.</li>

                <li>Map fields between Salesforce objects and external data sources to establish
                  relationships between data in different orgs.</li>

                <li>Map fields between custom objects and the fields that you have defined in your
                  business. For example, if you're importing data that includes both Account and
                  Contact information, related field mapping makes sure that each Contact is
                  associated with the appropriate Account. Map an Account ID field in the source
                  data to the Account lookup field in the Contact object in Salesforce. Correctly
                  set up related field mappings to make sure that the integrity of the data
                  relationships is maintained, which is crucial for accurate data reporting,
                  querying, and overall data management.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Runtime</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">The platform where data processing tasks are run. A runtime defines the set of
              operations and transformations that can be performed on the data, and the
              infrastructure used to carry out these tasks.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Run</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">The process of running a Data Processing Engine definition in the CRMA runtime
              or <span>Data 360</span> runtime.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Scheduling</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">The process of defining when and how often a batch job must be executed.
              Scheduling makes sure that data processing tasks are performed at appropriate times,
              whether on a recurring basis or in response to specific events. Scheduling makes
              sure that data processing tasks are performed consistently, efficiently, and in a
              timely manner.</td>

          </tr>
          <tr class="">
            <td data-label="Term" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e66 ">Writeback</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d5281e69 ">The process of sending or writing processed or transformed data as new or
              updated records in the target object.</td>

          </tr>
        </tbody>
      </table>