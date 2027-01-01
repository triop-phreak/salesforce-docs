---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 34ea68e1e8a9194542064bb50f14540fcb0c586cca8c95e8ad8141ab8a1168b3
title: Key Differences Between Revenue Cloud and Salesforce CPQ
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rev_migration_revenue_differences_from_cpq.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rev_migration_revenue_differences_from_cpq.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 79736597ffe0d48a8129d799ec1df8f0f62f38dd4f5783fa02cc71bc9b4c0210
description: Before planning your migration, review the various aspects of Revenue Cloud and how this platform differs from Salesforce CPQ.
products:
  - Revenue Cloud
release: "264"
---
# Key Differences Between Revenue Cloud and Salesforce CPQ

Before planning your migration, review the various aspects of Revenue Cloud and how this platform differs from Salesforce CPQ.

Revenue Cloud is a different system with a different data model, configuration approach, and capabilities. Treat your migration as a redesign rather than a direct migration of existing configurations.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198946e52">Dimension</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198946e55">Salesforce CPQ</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d198946e58">Revenue Cloud</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e52 ">Architecture</td>

            <td data-label="Salesforce CPQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e55 ">Managed package</td>

            <td data-label="Revenue Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e58 ">Native architecture on the Salesforce Platform</td>

          </tr>
          <tr class="">
            <td data-label="Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e52 ">Products</td>

            <td data-label="Salesforce CPQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e55 ">SKU-based with bundle and option hierarchy</td>

            <td data-label="Revenue Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e58 ">Attribute-based design with clear distinction between commercial and technical
              products</td>

          </tr>
          <tr class="">
            <td data-label="Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e52 ">Pricing engine</td>

            <td data-label="Salesforce CPQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e55 ">Browser-side, rules-based with sequential execution</td>

            <td data-label="Revenue Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e58 ">Server-side, high-performance pricing procedures with waterfall-based
              execution</td>

          </tr>
          <tr class="">
            <td data-label="Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e52 ">Pricing models</td>

            <td data-label="Salesforce CPQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e55 ">Price books, discount schedules, block pricing through rules</td>

            <td data-label="Revenue Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e58 ">
              <ul>
                <li>Support for pricing procedures, pricing elements, multi-dimensional pricing,
                  and one-time, subscription, and consumption-based models on a single
                  transaction.</li>

                <li>Bundle-based, volume-based, and attribute-based adjustments with declarative
                  extensibility for additional discounting mechanisms.</li>

                <li>Multiple selling models on a single product (SKU) through product selling
                  models.</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e52 ">Contract or account pricing</td>

            <td data-label="Salesforce CPQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e55 ">ContractedPrices custom object, account-specific workarounds</td>

            <td data-label="Revenue Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e58 ">Native support for ContractItemPrice on standard objects, account pricing,
              partner pricing, and channel-specific pricing</td>

          </tr>
          <tr class="">
            <td data-label="Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e52 ">UI and configuration</td>

            <td data-label="Salesforce CPQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e55 ">Quote line editor</td>

            <td data-label="Revenue Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e58 ">Screen flows, headless API, Constraint Rules Engine to validate large and
              complex product configurations by using Constraint Modeling Language (CML)</td>

          </tr>
          <tr class="">
            <td data-label="Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e52 ">Contract lifecycle</td>

            <td data-label="Salesforce CPQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e55 ">Limited, separate Contract Lifecycle Management</td>

            <td data-label="Revenue Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e58 ">Native Salesforce Contracts with AI-powered clause generation</td>

          </tr>
          <tr class="">
            <td data-label="Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e52 ">Order management</td>

            <td data-label="Salesforce CPQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e55 ">Order creation from quotes</td>

            <td data-label="Revenue Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e58 ">Order decomposition and fulfillment to orchestrate with downstream
              systems</td>

          </tr>
          <tr class="">
            <td data-label="Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e52 ">Billing and revenue</td>

            <td data-label="Salesforce CPQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e55 ">Separate Salesforce Billing managed package</td>

            <td data-label="Revenue Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e58 ">Unified billing and rating are natively supported on the Salesforce
              Platform</td>

          </tr>
          <tr class="">
            <td data-label="Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e52 ">Business APIs</td>

            <td data-label="Salesforce CPQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e55 ">Asynchronous All or Nothing Quoting APIs</td>

            <td data-label="Revenue Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e58 ">API-first headless architecture and standard Salesforce APIs</td>

          </tr>
          <tr class="">
            <td data-label="Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e52 ">Customization</td>

            <td data-label="Salesforce CPQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e55 ">Quote calculator and page security Apex plug-ins, execution order dependencies,
              custom objects</td>

            <td data-label="Revenue Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e58 ">Declarative pricing procedures and pricing elements for comprehensive, flexible
              pricing strategies, with Apex pre-hooks and post-hooks, AI-explainability, no-code
              support for most scenarios, flows, and CML constraints</td>

          </tr>
          <tr class="">
            <td data-label="Dimension" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e52 ">AI capabilities</td>

            <td data-label="Salesforce CPQ" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e55 ">Not available</td>

            <td data-label="Revenue Cloud" class="slds-cell-wrap" style="vertical-align:top;" headers="d198946e58 ">Agentforce AI agents to create and manage quotes, derive overage consumption,
              and handle billing inquiries with clear invoice line breakdowns</td>

          </tr>
        </tbody>
      </table>

#### See Also

- [Manage Your Quotes with CPQ](https://help.salesforce.com/s/articleView?id=sales.cpq_master.htm&language=en_US)