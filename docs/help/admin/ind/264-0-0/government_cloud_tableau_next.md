---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c525ea4149a0777225a0f874f7ec06f6573ead5afcb8043f2b292571ab8321e2
title: Tableau Next in Government Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/government_cloud_tableau_next.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.government_cloud_tableau_next.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 74b12b9ae51f3a9f1371cd8fcd6d7ae7812467af6b0a01bdd9337ecb14174a46
description: Make data-driven decisions with Tableau Next in Salesforce Government Cloud. Tableau Next helps US government agencies and public sector organizations securely analyze, gain insights from, and act on their data. Deliver instant, accurate, and personalized agentic insights while maintaining the highest compliance standards. Powered by Agentforce, Tableau Next automates analysis, enriches data exploration, and delivers actionable insights from your agency's data tailored to your agency’s mission.
products:
  - Government
  - Cross Cloud
release: "264"
---
# Tableau Next in Government Cloud

Make data-driven decisions with Tableau Next in Salesforce Government Cloud. Tableau Next helps US government agencies and public sector organizations securely analyze, gain insights from, and act on their data. Deliver instant, accurate, and personalized agentic insights while maintaining the highest compliance standards. Powered by Agentforce, Tableau Next automates analysis, enriches data exploration, and delivers actionable insights from your agency's data tailored to your agency’s mission.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions with <span>Data 360</span></td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)

Note

As of October 14, 2025, Data Cloud has been rebranded to Data 360. During this transition, you may see references to Data Cloud in our application and documentation. While the name is new, the functionality and content remains unchanged.

## Tableau Next Licensing

To use Tableau Next in Government Cloud, you need a Tableau Next Creator or Consumer license and a Data 360 user license. To use Concierge with Tableau Next, an Agentforce user license is required.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-government_cloud-264-0-0-production-enus/62ea8467-202f-463c-91f4-fd2de2bf9602/images/icon_note.png)

Note Before setting up Tableau Next, configure Data 360 and create a Data Model Object for your org. See [Set Up Data 360 for Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin_setup_dc.htm&language=en_US).

## Permission Sets

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
          <col style="width:25%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6984e104">Required License</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6984e107">Permission set</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6984e110">Description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6984e113">Data Cloud permission set requirement</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Required License" class="slds-cell-wrap" rowspan="3" style="vertical-align:top;" headers="d6984e104 ">Tableau Next Creator</td>

            <td data-label="Permission set" class="slds-cell-wrap" style="vertical-align:top;" headers="d6984e107 ">Tableau Next Admin</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6984e110 ">Set up Tableau Next and assign user permissions.</td>

            <td data-label="Data Cloud permission set requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d6984e113 ">Data Cloud Admin OR Data Cloud Data Aware Specialist</td>

          </tr>
          <tr class="">
            <td data-label="Permission set" class="slds-cell-wrap" style="vertical-align:top;" headers="d6984e107 ">Tableau Next Platform Analyst</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6984e110 ">Edit access to Tableau Next features in the production environment.</td>

            <td data-label="Data Cloud permission set requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d6984e113 ">Data Cloud Admin OR Data Cloud Data Aware Specialist</td>

          </tr>
          <tr class="">
            <td data-label="Permission set" class="slds-cell-wrap" style="vertical-align:top;" headers="d6984e107 ">Tableau Next Self-Service Analyst</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6984e110 ">Edit access to Tableau Next features and view access in the production
              environment.</td>

            <td data-label="Data Cloud permission set requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d6984e113 ">Data Cloud User</td>

          </tr>
          <tr class="">
            <td data-label="Required License" class="slds-cell-wrap" style="vertical-align:top;" headers="d6984e104 ">Tableau Next Consumer</td>

            <td data-label="Permission set" class="slds-cell-wrap" style="vertical-align:top;" headers="d6984e107 ">Tableau Next Consumer</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d6984e110 ">View Tableau Next dashboards, workbooks, and metrics.</td>

            <td data-label="Data Cloud permission set requirement" class="slds-cell-wrap" style="vertical-align:top;" headers="d6984e113 ">Data Cloud User</td>

          </tr>
        </tbody>
      </table>

Tableau Next helps public sector agencies understand data trends and build mission knowledge. Ask complex questions about your agency's data in natural language and receive instant, visualized answers. Data 360 unifies customer and operational data to provide a trusted foundation for analysis. Tableau Next leverages this foundation to visualize data, reduce silos, and deliver actionable insights through semantic modeling.

From real-time alerts on new data trends, to triggering workflows to mitigate issues, Tableau Next allows you to initiate workflows while viewing analytics, closing the gap between insight and action for mission-critical operations.

## Compliance

Tableau Next is Federal Risk and Authorization Management Program (FedRAMP) High authorized for Government Cloud Plus customers.

#### See Also

- [Government Cloud Available Products and Features](https://help.salesforce.com/s/articleView?id=000396813&type=1&mode=1&language=en_US)
- [What’s Included in Government Cloud](https://help.salesforce.com/s/articleView?id=ind.government_cloud_learn_included.htm&release=264.0.0&type=5 "Learn what’s available for agencies using Salesforce Government Cloud. Explore included services, compliance considerations, and data protection protocols. Transform your agency’s implementation of Government Cloud with a custom selection of products and features.")
- [Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua.htm&type=5&language=en_US)
- [Tableau Next Considerations, Guidelines, and Limits](https://help.salesforce.com/s/articleView?id=analytics.tua_limits_and_guidelines.htm&type=5&language=en_US)
- [Admin: Set Up Tableau Next](https://help.salesforce.com/s/articleView?id=analytics.tua_admin.htm&type=5&language=en_US)
- [Create a Semantic Model in Tableau Semantics](https://help.salesforce.com/s/articleView?id=data.c360_a_sl_data_models_create_new.htm&type=5&language=en_US)
- [About Semantic Models](https://help.salesforce.com/s/articleView?id=analytics.tua_data_sdm_about_models.htm&type=5&language=en_US)
- [Data 360 Standard Permission Sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5&language=en_US)