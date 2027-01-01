---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f987ef3235e9b8a24a1e8d13c4a0f9afab0d9be1807f7ab6328a955394669abf
title: Data 360 Connectors for B2B Commerce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/commerce/264-0-0/comm_datacloud_connectors.md
canonical_url: https://help.salesforce.com/s/articleView?id=commerce.comm_datacloud_connectors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fb362f2fae5e164528d51b205554e4d687005ea3bb20c689c12aab680fdacc05
description: When you provision Data 360, it's connected to your Salesforce org and has access to data from B2B, D2C Commerce, and Salesforce Order Management. You can use connectors to bring data into Data 360 from other sources, such as Omichannel Inventory or store customer engagement data.
products:
  - Commerce
  - B2B Commerce
release: "264"
---
# Data 360 Connectors for B2B Commerce

When you provision Data 360, it's connected to your Salesforce org and has access to data from B2B, D2C Commerce, and Salesforce Order Management. You can use connectors to bring data into Data 360 from other sources, such as Omichannel Inventory or store customer engagement data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=commerce.comm_editions.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

This table shows connectors for commerce, the data they bring into Data 360, and links to resources that explain how the data source objects are mapped to data model objects (DMOs) in Data 360. The table also includes a link to a resource that describes how to set up the connector.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51045e76">Connector</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51045e79">Data Source</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51045e82">Data Mapping</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d51045e85">Learn More</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Connector" class="slds-cell-wrap" style="vertical-align:top;" headers="d51045e76 ">
              <p>Salesforce CRM</p>
              <p style="margin-bottom:0;">(connected during <span>Data 360</span>
                provisioning)</p>
            </td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d51045e79 ">
              <ul>
                <li>B2B</li>

                <li>D2C Commerce</li>

                <li>Salesforce Order Management</li>

              </ul>
            </td>

            <td data-label="Data Mapping" class="slds-cell-wrap" style="vertical-align:top;" headers="d51045e82 "><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_crm_data_mappings_commerce_cloud.htm&amp;language=en_US" target="_blank"><u>Salesforce Commerce Data Bundle
                  Mapping</u></a></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d51045e85 ">
              <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_crm_connector.htm&amp;language=en_US" target="_blank"><u>Salesforce CRM Connector</u></a>
            </td>

          </tr>
          <tr class="">
            <td data-label="Connector" class="slds-cell-wrap" style="vertical-align:top;" headers="d51045e76 ">Omnichannel Inventory</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d51045e79 ">
              <ul>
                <li>Omnichannel Inventory</li>

              </ul>
            </td>

            <td data-label="Data Mapping" class="slds-cell-wrap" style="vertical-align:top;" headers="d51045e82 "><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_oci_data_mappings.htm&amp;language=en_US" target="_blank"><u>Omnichannel Inventory Data Mapping</u></a></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d51045e85 "><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_oci_connector.htm&amp;language=en_US" target="_blank"><u>Omnichannel Inventory Connector</u></a></td>

          </tr>
          <tr class="">
            <td data-label="Connector" class="slds-cell-wrap" style="vertical-align:top;" headers="d51045e76 ">Experience Cloud Integration</td>

            <td data-label="Data Source" class="slds-cell-wrap" style="vertical-align:top;" headers="d51045e79 ">
              <ul>
                <li>Enhanced LWR Site Engagement Events</li>

              </ul>
            </td>

            <td data-label="Data Mapping" class="slds-cell-wrap" style="vertical-align:top;" headers="d51045e82 "><a href="https://developer.salesforce.com/docs/atlas.en-us.exp_cloud_lwr.meta/exp_cloud_lwr/data_event_reference.htm" target="_blank"><u>Event Reference Mapping</u></a></td>

            <td data-label="Learn More" class="slds-cell-wrap" style="vertical-align:top;" headers="d51045e85 "><a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_data_cloud.htm&amp;language=en_US" target="_blank"><u>Connect Experience Cloud to <span>Data 360</span></u></a></td>

          </tr>
        </tbody>
      </table>

You can also expand your data source possibilities using SDKs, the Ingestion API, the MuleSoft Anypoint Connector, or one of our third-party integrations. See [Data 360: Connectors and Integrations](https://help.salesforce.com/s/articleView?id=data.c360_a_sources_targets.htm&language=en_US) for a list of available connectors and their associated documentation.

#### See Also

- [Set Up Data 360 for B2B Commerce](https://help.salesforce.com/s/articleView?id=commerce.comm_datacloud_commerce_setup_b2b_d2c.htm&release=264.0.0&type=5 "Integrate B2B Commerce with Data 360 to gain key business insights and unlock valuable analytics, personalization and automation capabilities for your store.")