---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ca4a23b296ebc21ed1419fb5e0312f71982735e28f2739d6a5d9c6c5a406b5df
title: Data 360 Connectors for B2C Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_datacloud_connectors.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_datacloud_connectors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7b20904e59407f3076d6ce7be6b18aad0a2ef78b8eca05101268387ff67da4ea
description: When you provision Data 360, it's connected to your Salesforce org and has access to data from B2B Commerce and Salesforce Order Management. You can use connectors to bring data into Data 360 from other sources, such as order data from B2C Commerce or engagement data from websites and mobile apps.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Data 360 Connectors for B2C Commerce

When you provision Data 360, it's connected to your Salesforce org and has access to data from B2B Commerce and Salesforce Order Management. You can use connectors to bring data into Data 360 from other sources, such as order data from B2C Commerce or engagement data from websites and mobile apps.

This table shows common connectors for commerce, the data they bring into Data 360, how credit consumption applies, and links to resources that explain how the data source objects are mapped to data model objects (DMOs) in Data 360. The table also includes a link to a resource that describes how to set up the connector.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:16.666666666666664%">
          <col style="width:20%">
          <col style="width:30%">
          <col style="width:16.666666666666664%">
          <col style="width:16.666666666666664%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d260121e62">Connector</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d260121e65">Data Source</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d260121e68">Credit Consumption</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d260121e71">Data Mapping</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d260121e74">Learn More</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Connector" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e62 ">Web and Mobile Apps</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e65 ">
              <ul>
                <li>B2C Commerce storefront engagement events (for example, cart interactions,
                  checkout progression, product views)</li>

              </ul>
            </td>

            <td data-label="Credit Consumption" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e68 ">Ingestion of structured data via this connector is included in <span>Data 360</span>.</td>

            <td data-label="Data Mapping" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e71 ">
              <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_engagement_events_reference_overview.htm&amp;release=264.0.0&amp;type=5" title="Engagement events capture customer interactions from B2C Commerce storefronts in near real-time and map that data into Data 360 Data Model Objects (DMOs).">Engagement Events Integration Reference</a>
            </td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e74 ">
              <a href="https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_send_engagement_events_container.htm&amp;release=264.0.0&amp;type=5" title="As shoppers interact with B2C Commerce storefronts, they generate engagement events, such as adding an item to a cart or starting checkout. Ingest this real-time data into Data 360 for harmonization, insights, and personalization.">Ingesting B2C Commerce Engagement Events</a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Connector" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e62 ">Salesforce B2C Commerce Intelligence</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e65 ">
              <ul>
                <li>Salesforce B2C Commerce Data Lakehouse</li>

              </ul>
            </td>

            <td data-label="Credit Consumption" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e68 ">Bath ingestion of structured data via this connector is included with <span>Data 360</span>. Data federation via this connector is included for
              customers using Data 360 Flex Credits, but metered for customers with Data Services
              credits. </td>

            <td data-label="Data Mapping" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e71 ">
              <a href="https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-create-b2ce-data-stream.html" target="_blank"><u>Create a Salesforce B2C Commerce Intelligence Data Stream</u></a>
            </td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e74 "><a href="https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-b2ce-connector.html" target="_blank"><u>Salesforce B2C Commerce Intelligence Connector</u></a></td>

          </tr>
          <tr class="">
            <td data-label="Connector" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e62 ">Apache Iceberg File Federation</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e65 ">
              <ul>
                <li>B2C Commerce domain data (for example, products, orders, customer profiles,
                  and custom attributes for products and customer profiles)</li>

              </ul>
            </td>

            <td data-label="Credit Consumption" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e68 ">
              <p style="margin-bottom:0;">Data federation is included with <span>Data 360</span> for customers who
                use <span>Data 360</span> Flex Credits. For customers who use Data Services
                credits, data federation is metered. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_federation.htm&amp;language=en_US" target="_blank"><u>Billing Considerations for Data Federation</u></a>.</p>
            </td>

            <td data-label="Data Mapping" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e71 "><a href="https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_domain_data_mappings.htm&amp;release=264.0.0&amp;type=5" title="When ingesting B2C Commerce domain data using the Apache Iceberg connector, you must manually map these source objects to Data Model Objects (DMOs) in Data 360.">B2C Commerce Domain Data Mappings</a></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e74 "><a href="https://help.salesforce.com/s/articleView?id=cc.b2c_data_cloud_iceberg_domain_data.htm&amp;release=264.0.0&amp;type=5" title="Set up the Apache Iceberg File Federation connection to ingest B2C Commerce domain data—including products, orders, customer profiles, and custom attributes for products and customer profiles—into Data 360.">Ingest B2C Commerce Domain Data Using the Apache Iceberg Connector</a></td>

          </tr>
          <tr class="">
            <td data-label="Connector" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e62 ">
              <p>Salesforce CRM</p>
              <p style="margin-bottom:0;">(connected during <span>Data 360</span>
                provisioning)</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e65 ">
              <ul>
                <li>Salesforce Order Management</li>

              </ul>
            </td>

            <td data-label="Credit Consumption" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e68 ">Ingestion of structured data via this connector is included in <span>Data 360</span>.</td>

            <td data-label="Data Mapping" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e71 ">
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_crm_data_mappings_commerce_cloud.htm&amp;language=en_US" target="_blank"><u>Salesforce Commerce Data Bundle Mapping</u></a>
            </td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e74 ">
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_crm_connector.htm&amp;language=en_US" target="_blank"><u>Salesforce CRM Connector</u></a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Connector" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e62 ">Omnichannel Inventory</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e65 ">
              <ul>
                <li>Omnichannel Inventory</li>

              </ul>
            </td>

            <td data-label="Credit Consumption" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e68 ">
              <p style="margin-bottom:0;">This connector is billed as data ingestion or data federation, depending on how
                you set it up. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_ingestion.htm&amp;language=en_US" target="_blank"><u>Billing Considerations for Data Ingestion</u></a> and <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_billing_considerations_for_data_federation.htm&amp;language=en_US" target="_blank"><u>Billing Considerations for Data Federation</u></a>.</p>
            </td>

            <td data-label="Data Mapping" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e71 ">
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_oci_data_mappings.htm&amp;language=en_US" target="_blank"><u>Omnichannel Inventory Data Mapping</u></a>
            </td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d260121e74 ">
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_oci_connector.htm&amp;language=en_US" target="_blank"><u>Omnichannel Inventory Connector</u></a>
            </td>

          </tr>
        </tbody>
      </table>

You can also expand your data source possibilities using SDKs, the Ingestion API, the MuleSoft Anypoint Connector, or one of our third-party integrations. See [Data 360: Connectors and Integrations](https://help.salesforce.com/s/articleView?id=data.c360_a_sources_targets.htm&language=en_US) for a list of available connectors and their associated documentation. Also see [Data 360 Pricing](https://www.salesforce.com/data/pricing/) for information about rates.

## Activity After Ingestion

Credit consumption for data ingestion or data federation is separate from credit consumption for other Data 360 services. Transforms, queries, and data federation can consume credits. To understand how services in Data 360 are billed,see [Data 360 Consumption: Quick Look](https://trailhead.salesforce.com/content/learn/modules/data-cloud-credit-consumption-quick-look).

## B2C Commerce CDP Connector

The [B2C Commerce CDP Connector](https://help.salesforce.com/s/articleView?id=cc.b2c_commerce_cloud_cdp_connector.htm&release=264.0.0&type=5 "This connector is no longer recommended.") is no longer recommended. For current connector options, use the connectors in this table.