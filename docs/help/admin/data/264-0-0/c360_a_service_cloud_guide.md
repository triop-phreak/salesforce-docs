---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0434a809c0042fbfbb63c3e581508f2e52402a1096e001f03daf3893a5862817
title: Consolidate Customer Service Data for Improved Support
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_service_cloud_guide.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_service_cloud_guide.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1be5dd3e63a718d56cb7d2c5de764b2ad38a25b85d3ffeecd1d1c925b00ba3c2
description: Data Cloud provides you with a 360 view of your customers by unifying and harmonizing all customer service data in Service Cloud.
products:
  - Data 360
release: "264"
---
# Consolidate Customer Service Data for Improved Support

Data Cloud provides you with a 360 view of your customers by unifying and harmonizing all customer service data in Service Cloud.

## About this Guide

This multi-step solution requires various users to complete steps in Data Cloud and Service Cloud. This solution helps you ingest data, unify that data, and create an insight, and view unified profiles.

To complete this use case, review the features used, permissions required, and associated skills.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:19.342359767891683%">
          <col style="width:80.65764023210832%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178720e34">&nbsp;</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d178720e35">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d178720e34 "><strong>Products or Features</strong></td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d178720e35 ">
              <ul>
                <li>Data Cloud</li>
                <li>Service Cloud</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d178720e34 "><strong>Roles and Permissions</strong></td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d178720e35 ">
              <ul>
                <li>Data Cloud Architect permission set</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d178720e34 "><strong>Associated Skills</strong></td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d178720e35 ">
              <ul>
                <li>SQL</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

Let's review the high-level steps we cover in this guide.

## Configure Users and Install Data Bundles

Set up Data Cloud users, add the appropriate permission sets, and then install data bundles.

## Ingest and Map Data

Use a starter data bundle to create a data stream for Service Cloud. Then map required fields for Identity Resolution.

## Unify Service Data with Identity Resolution

Link multiple sources of data into a unified profile using an identity resolution ruleset that contains match and reconciliation rules based on the Individual data model object. Then view the profile in Profile Explorer.

- **[Configure Users and Install Service Cloud Data Bundle](https://help.salesforce.com/s/articleView?id=data.c360_a_conf_connect_dc4service.htm&release=264.0.0&type=5)**  
    Set up Data Cloud users, add the appropriate permission sets, and then install Service Cloud data bundle. These steps are all done within Data Cloud Setup.
- **[Ingest and Map Data from Service Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_ingest_map_dc4service.htm&release=264.0.0&type=5)**  
    In Data Cloud, you can connect to many data sources. Many of the Salesforce connectors have a starter data bundle to help you quickly set up a data streams, create data lake objects, and map to the data model automatically. However, you must map custom objects and some required fields to the Customer 360 Data Model to use Identity Resolution.
- **[Unify Service Data with Identity Resolution](https://help.salesforce.com/s/articleView?id=data.c360_a_unify_data_dc4service.htm&release=264.0.0&type=5)**  
    Link multiple sources of data into a unified profile using an identity resolution ruleset. A ruleset contains match and reconciliation rules based on the Account data model object or the Individual data model object.
- **[Analyze Service Data with Calculated Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_analyze_ci_dc4service.htm&release=264.0.0&type=5)**  
    Calculate multidimensional metrics on your data within Data Cloud. You can create metrics at the profile, segment, and population levels. For example, evaluate performance at the channel level or use product metrics to understand purchasing and browsing behavior.
- **[Next Steps with Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_summary_dc4sales.htm&release=264.0.0&type=5)**  
    The use cases detailed in this guide give you a glimpse into how you can use Data Cloud to power your unified Customer 360. When you connect and unify more data sources, the more useful your unification, insights, and analytics become.