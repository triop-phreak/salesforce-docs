---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2f8d91f6c9c0c7dde004327f5a7db549a1b442a16e9416789cbce3646517ded3
title: "A Solid Data Foundation: Data 360 and Informatica IDMC"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_informatica.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_informatica.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 575c8192913fcd7c3ca203b35c5b80fc6025fa4b7b76d97ccbed16123eaea5b7
description: Salesforce offers foundational data management capabilities with Data 360 and Informatica’s Intelligent Data Management Cloud (IDMC). IDMC offers advanced data quality, lineage, governance, and Master Data Management (MDM) capabilities. Data 360 connects, harmonizes, and unifies data into unified profiles to provide a secure and trusted data foundation. You can use Data 360 and IDMC in parallel or individually at different stages in your project.
products:
  - Data 360
release: "264"
---
# A Solid Data Foundation: Data 360 and Informatica IDMC

Salesforce offers foundational data management capabilities with Data 360 and Informatica’s Intelligent Data Management Cloud (IDMC). IDMC offers advanced data quality, lineage, governance, and Master Data Management (MDM) capabilities. Data 360 connects, harmonizes, and unifies data into unified profiles to provide a secure and trusted data foundation. You can use Data 360 and IDMC in parallel or individually at different stages in your project.

## Working Together

Use IDMC and Data 360 for complementary data governance initiatives including metadata management, business glossary creation, and rule-based policies. The apps work together to connect to all of your data sources, regardless of type, to mine actionable information from your data. Enhance your AI use cases in Data 360 through Agentforce or through Model Context Protocol (MCP) servers. In IDMC use CLAIRE GPT, an AI tool that can perform analytics, provide data recommendations, and automate data tasks.

Use IDMC for data integration, classification, governance, data quality, and ongoing data maintenance. IDMC delivers trusted, cleansed data that Data 360 can activate for various use cases.

## MDM and Unified Profiles

One key conceptual difference is that IDMC creates a golden record using MDM, while Data 360 creates unified profiles with Identity Resolution.

- **MDM**. Use IDMC to create and manage clean, enriched, and deduplicated master records that can act as a single source of truth for your organization. MDM is flexible and can handle various datasets from suppliers, locations, to countries, and cost centers.
- **Unified Profiles**. Use Identity Resolution rulesets in Data 360 to create unified profiles that links data. Unified profiles retain contact point values from all your sources, so you can build a holistic view without losing, consolidating, or overwriting the underlying data.

Because Data 360 isn’t an MDM system, its Identity Resolution capabilities don’t replace IDMC MDM functionality. Instead, it acts as a complement to your existing MDM solutions. Your MDM manages the master data, and unified profiles act as the activation layer that makes that data actionable.

Regardless of how you use them individually, together, Data 360 and IDMC create a complete toolset for every aspect of data management.

## Find Resources

Learn more about IDMC and Data 360 and how you can release the full value of your data.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:26.954177897574123%">
          <col style="width:73.04582210242587%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32807e78">JOB</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d32807e81">Resource</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="JOB" class="slds-cell-wrap" style="vertical-align:top;" headers="d32807e78 ">Get started</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d32807e81 ">
              <ul>
                <li><a href="https://trailhead.salesforce.com/content/learn/modules/quick-look-informatica/get-to-know-informatica-ql" target="_blank"><u>Unlock Business Value with Informatica and
                      Salesforce</u></a></li>

                <li>
                  <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_customer360_lm.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Data 360 Features and Learning
                      Path</u></a>
                </li>

                <li>
                  <a href="https://onlinehelp.informatica.com/iics/prod/cdi/en/index.htm#page/ab-cloud-introduction/Introducing_Informatica_Cloud_Data_Integration.html" target="_blank"><u>Get started with data integration tasks in
                      IDMC</u></a>
                </li>

                <li><a href="https://onlinehelp.informatica.com/iics/prod/cdi/en/index.htm#page/cc-cloud-dbi_intro/Introducing_Data_Ingestion_and_Replication.html" target="_blank"><u>Ingest data to your enterprise
                    </u></a></li>

                <li><a href="https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-thirdparty-connectors.html" target="_blank"><u>Data 360 Connectors and
                      Integrations</u></a></li>

                <li>
                  <a href="https://onlinehelp.informatica.com/IICS/prod/c360/en/index.htm#page/bb-c360-introduction/Introducing_Customer_360_SaaS.html" target="_blank"><u>Streamline customer onboarding in
                      IDMC</u></a>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="JOB" class="slds-cell-wrap" style="vertical-align:top;" headers="d32807e78 ">Learn terminology</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d32807e81 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_glossary_guide.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Bookmark the Data 360 Glossary of Terms</u></a></li>

                <li><a href="https://onlinehelp.informatica.com/iics/prod/cdi/en/index.htm#page/x-idmc-glossary/A.html" target="_blank"><u>Bookmark the IDMC Glossary of Terms</u></a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="JOB" class="slds-cell-wrap" style="vertical-align:top;" headers="d32807e78 ">Build an MDM</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d32807e81 ">
              <ul>
                <li><a href="https://www.informatica.com/resources/articles/what-is-master-data-management.html" target="_blank"><u>What is Master Data Management (MDM)?</u></a>
                </li>

                <li><a href="https://onlinehelp.informatica.com/IICS/prod/b360/en/index.htm#page/bb-b360-introduction/Introducing_Informatica_Cloud_Business_360_Console.html" target="_blank">Introducing Informatica Cloud Business 360
                    Console</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="JOB" class="slds-cell-wrap" style="vertical-align:top;" headers="d32807e78 ">Connect data</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d32807e81 ">
              <ul>
                <li><a href="https://docs.informatica.com/master-data-management-cloud/business-360-console/current-version/mdm-extension-for-data-360/introducing-mdm-extension-for-data-360.html" target="_blank">MDM Extension for Data 360</a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="JOB" class="slds-cell-wrap" style="vertical-align:top;" headers="d32807e78 ">Create a unified profile</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d32807e81 ">
              <ul>
                <li><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_unify_source_profiles.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Unify Source Profiles in Data 360</u></a>
                </li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="JOB" class="slds-cell-wrap" style="vertical-align:top;" headers="d32807e78 ">Govern and secure data</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d32807e81 ">
              <ul>
                <li><a href="https://onlinehelp.informatica.com/IICS/prod/DGC/en/index.htm#page/cloud-data-governance-and-catalog-introduction-and-getting-started/Introduction.html" target="_blank"><u>Analyze and govern your data with
                      Informatica</u></a></li>

                <li><a href="https://help.salesforce.com/s/articleView?id=data.c360_a_data_gov_capabilities.htm&amp;type=5&amp;language=en_US" target="_blank"><u>Data Governance in Data 360</u></a></li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="JOB" class="slds-cell-wrap" style="vertical-align:top;" headers="d32807e78 ">Use AI tools</td>

            <td data-label="Resource" class="slds-cell-wrap" style="vertical-align:top;" headers="d32807e81 ">
              <ul>
                <li><a href="https://onlinehelp.informatica.com/IICS/prod/clairegpt/en/index.htm#page/ab-using-claire-gpt/Using_CLAIRE_GPT.html" target="_blank"><u>Apply AI to your data processes with CLAIRE
                      GPT</u></a>
                </li>

                <li><a href="https://help.salesforce.com/s/articleView?id=ai.generative_ai_plan_project.htm&amp;type=5&amp;language=en_US" target="_blank"><u>AI Project Success with Agentforce</u></a></li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>