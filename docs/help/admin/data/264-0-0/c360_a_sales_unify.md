---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8bbe7dbd07f5d0b47f4b7353edd51ea724cd7c0213b9a08e83b4ce292a249fe
title: Unify Leads for Targeted Selling
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_sales_unify.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_sales_unify.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d34a949f0de65ba4c2259b7ab849fdf57368156f69779e7ca7ed70401ddd33a
description: Improve sales experiences by unifying data with Data Cloud. Use that data to unlock insights to enhance Sales Cloud. Combine your Sales Cloud data to identify opportunities with priority customers to sell products and services.
products:
  - Data 360
release: "264"
---
# Unify Leads for Targeted Selling

Improve sales experiences by unifying data with Data Cloud. Use that data to unlock insights to enhance Sales Cloud. Combine your Sales Cloud data to identify opportunities with priority customers to sell products and services.

## About this Guide

This multi-step solution requires various users to complete steps in Data Cloud and Sales Cloud. This solution helps you ingest data, unify that data, and create an insight, and view unified profiles.

To complete this use case, review the features used, permissions required, and associated skills.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:19.342359767891683%">
          <col style="width:80.65764023210832%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d227551e34">&nbsp;</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d227551e35">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d227551e34 "><strong>Products or Features</strong></td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d227551e35 ">
              <ul>
                <li>Data Cloud</li>
                <li>Sales Cloud</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d227551e34 "><strong>Roles and Permissions</strong></td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d227551e35 ">
              <ul>
                <li>Data Cloud Architect permission set</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d227551e34 "><strong>Associated Skills</strong></td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d227551e35 ">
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

Use a starter data bundle to create a data stream for Leads. Then map required fields for Identity Resolution.

## Unify Sales Data with Identity Resolution

Link multiple sources of data into a unified profile using an identity resolution ruleset that contains match and reconciliation rules based on the Individual data model object. Then view the profile in Profile Explorer.

## Analyze Sales Data with Calculated Insights

Create a calculated insight, Unified Individual Counts by Sales Object, and then view it in Data Explorer.

![Graphic divider](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/Comms_DC_Tan_AddResources.png)

 [![Help icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_knowledge_base.png) About Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud.htm&type=5&language=en_US)

 [![Trailhead icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_trailhead_alt.png) Sales Cloud Enhancements with Data Cloud: Quick Look](https://trailhead.salesforce.com/content/learn/modules/sales-cloud-enhancements-with-data-cloud-quick-look)

 [![Help icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/landing_knowledge_base.png) Data Cloud Glossary](https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&type=5&language=en_US)

- **[Configure Users and Install the Sales Cloud Data Bundle](https://help.salesforce.com/s/articleView?id=data.c360_a_conf_connect_dc4sales.htm&release=264.0.0&type=5)**  
    Set up Data Cloud users, add the appropriate permission sets, and then install the Sales Cloud data bundle. These steps are all done within Data Cloud Setup.
- **[Ingest and Map Data from Sales Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_ingest_map_dc4sales.htm&release=264.0.0&type=5)**  
    In Data Cloud, you can connect to many data sources. Many of the Salesforce connectors have a starter data bundle to help you quickly set up a data streams, create data lake objects, and map to the data model automatically. However, you must map custom objects and some required fields to the Customer 360 Data Model to use Identity Resolution.
- **[Unify Sales Data with Identity Resolution](https://help.salesforce.com/s/articleView?id=data.c360_a_unify_data_dc4sales.htm&release=264.0.0&type=5)**  
    Link multiple sources of data into a unified profile using an identity resolution ruleset. A ruleset contains match and reconciliation rules based on the Account data model object or the Individual data model object.
- **[Analyze Sales Data with Calculated Insights](https://help.salesforce.com/s/articleView?id=data.c360_a_analyze_ci_dc4sales.htm&release=264.0.0&type=5)**  
    Calculate multidimensional metrics on your data within Data Cloud. You can create metrics at the profile, segment, and population levels. For example, evaluate performance at the channel level or use product metrics to understand purchasing and browsing behavior.