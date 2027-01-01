---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 31b95f8d470766cd2c4f317287f4a7a0fc728e4b2c309bc5dc630022e345c0f4
title: Unify Service Data with Data 360 Reporting
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/support_data_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.support_data_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4a5355c58dfd5c05c3ea3497883b491f64a15df7e9d4ac9caa9efb5d85888b0b
description: Combine your service CRM data with engagement data from other sources so your support reps and supervisors can better help customers.
products:
  - Service Cloud
release: "264"
---
# Unify Service Data with Data 360 Reporting

Combine your service CRM data with engagement data from other sources so your support reps and supervisors can better help customers.

Service Cloud includes lots of data that you're familiar with, such as cases and accounts. But your customers are generating other data that can provide valuable context to your support team. Customers aren’t just filing cases; they're browsing your website, buying and returning products, giving feedback, and clicking marketing emails. When you integrate Data 360 with Service and Field Service, you can access and analyze that additional data in automations and data visualizations.

To get the whole picture about your forecast and the pipeline that’s there to fill it, gather and prepare data from these possible sources.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35173e56">Data Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d35173e59">Examples</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35173e56 ">CRM data from Salesforce</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d35173e59 ">
              <ul>
                <li>Accounts</li>

                <li>Open cases</li>

                <li>Work orders</li>

                <li>Service appointments</li>

                <li>Assets</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35173e56 ">Third-party data</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d35173e59 ">
              <ul>
                <li>Past purchases</li>

                <li>Products and services</li>

                <li>Web engagement</li>

                <li>Billing</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="Data Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d35173e56 ">Systems and assets</td>

            <td data-label="Examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d35173e59 ">
              <ul>
                <li>Network data</li>

                <li>System performance data</li>

                <li>Device data</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Unifying this data means your support team has the information they need to deliver proactive, data-driven customer service.

The Salesforce admin works in Setup and Data Cloud Setup to set up your Salesforce org, organize your data streams, and unlock insights that can be leveraged during service interactions.

## Task 1: Configure Users for Data 360

To work with external data in Salesforce, make sure that Data 360 is set up and provisioned in your Salesforce org.

1. [Set up a Data 360 admin user](https://help.salesforce.com/s/articleView?id=data.c360_a_setup_walkthrough.htm&type=5&language=en_US).
2. [Assign Data 360 permission sets](https://help.salesforce.com/s/articleView?id=data.c360_a_userpermissions.htm&type=5&language=en_US).

## Task 2: Connect Your Data Sources to Data 360

Data sources are the places that currently hold your data. Those places can be Salesforce for cases and work orders or third-party sources such as Google Storage or Amazon S3 for past purchases or web engagement data. To bring your data together, connect your data sources in Data 360. How you connect your data depends on where the data is coming from. Make a list of where this data comes from and who has access and credentials to this data.

1. Install the Service bundle in Data Cloud Setup. See [Salesforce CRM Connector](https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_crm_connector.htm&type=5&language=en_US).
2. Configure third-party data sources using a [connector service](https://help.salesforce.com/s/articleView?id=data.c360_a_salesforce_connectors.htm&type=5&language=en_US) or a [pre-built connector or integration](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-data-cloud-integrations.html) in Data Cloud Setup. You can also connect data, but not store it, through partner data sources using the Data 360 [Bring Your Own Lake (BYOL) Data Federation](https://help.salesforce.com/s/articleView?id=data.c360_a_byol_data_federation.htm&type=5&language=en_US).

## Task 3: Bring Voice Call and Messaging Transcripts into Data 360

Get insights from your service team’s voice calls and enhanced messaging sessions by adding your transcript data to Data 360. Without this feature, supervisors have limited options for reporting on voice and messaging activity.

1. [Enable transcripts in Data Cloud](https://help.salesforce.com/s/articleView?id=service.conversation_transcript_analyze.htm&type=5&language=en_US).
2. In Data Cloud Setup, view two new data streams that were created: one for conversation entries and one for related records, each with a data connector type of Conversation Storage. The data streams are mapped to the Conversation Entry and Engagement Topic data model objects, respectively.

After transcripts are enabled in Data 360, you can create Conversation Entry reports in Data 360, perform SOQL queries, and send API requests to the Data 360 endpoint.

## Task 4: Map Your Data

Now that your data sources are connected, create data streams to bring the data into Salesforce. Your data is brought in as is, which means fields and their data types are imported without transformation. Next, this data must be mapped to the data model objects (DMOs) in Data Cloud.

1. [Create a data stream for your Salesforce CRM](https://help.salesforce.com/s/articleView?id=data.c360_a_create_crm_data_stream.htm&type=5&language=en_US) using a starter data bundle, which includes accounts, cases, and work orders. The data stream comes with pre-mapped fields for standard Salesforce objects.
2. Create a data stream and for each of the external data sources. See [Data Sources in Data Cloud](https://help.salesforce.com/s/articleView?id=data.c360_a_connectors.htm&type=5&language=en_US) to find all the connection steps for your data sources.
3. For external sources and custom objects, you need to map your data to DMOs. Map all fields that are required for your business use cases and to complete identity resolution.

See [Data Mapping](https://help.salesforce.com/s/articleView?id=data.c360_a_data_mapping.htm&type=5&language=en_US).

## Task 5: Unify Your Data into Profiles

Use an identity resolution ruleset to link multiple sources of data into one profile. A ruleset contains match and reconciliation rules based on the Account data model object or the Individual data model object.

1. [Create an identity resolution ruleset](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution_ruleset_create.htm&type=5&language=en_US).
2. [Add match rules](https://help.salesforce.com/s/articleView?id=data.c360_a_match_rules_configure.htm&type=5&language=en_US).
3. [Set a default reconciliation rule](https://help.salesforce.com/s/articleView?id=data.c360_a_reconciliation_rules_setdefault.htm&type=5&language=en_US).
4. Run the ruleset and then view unified profile results in [Profile Explorer](https://help.salesforce.com/s/articleView?id=data.c360_a_profile_explorer.htm&type=5&language=en_US).

See [Unify Source Profiles](https://help.salesforce.com/s/articleView?id=data.c360_a_identity_resolution.htm&type=5&language=en_US).

## Task 6: Set Up Foundational Service Dashboards

Get pre-built dashboards to track KPIs and trends related to cases, Knowledge, Omni-Channel routing, and other service features. Surface data from these dashboards, such as the Customer Effort Score, in the Service Console to guide support reps during service interactions. While you can build your own apps in Data 360 without Service Intelligence, it's nice to have someone else do the visualization work for you.

For steps, see [Service Intelligence Setup](https://help.salesforce.com/s/articleView?id=service.service_intelligence_setup.htm&type=5&language=en_US).

## What's Next

Now that you’ve connected your data, you can bring the power of that data across Salesforce. Here are a few suggested next steps.

**Enrich service records with insights.** After establishing a calculated insight or other supported Data 360 object, you can use it across Salesforce. Give your support team access to that great data by adding it to a custom field on account, contact, or case records.

**Take advantage of pre-built Field Service dashboards.** Monitor key contact center performance metrics with dashboards focused on assets, work orders, and service appointments. For example, understand and monitor service appointment volume across your organization by territory, status, work type, account, priority, and other attributes. For steps, see [Field Service Intelligence Setup](https://help.salesforce.com/s/articleView?id=service.ifs_setup.htm&type=5&language=en_US).

**Monitor asset health to proactively address issues.** Move from reactive, break-fix service to proactive field service with pre-built Asset Health Score dashboards and related Calculated Insights (CIs). Einstein draws on asset data and repair history to calculate an Asset Health Score and trigger an action for each asset, such as scheduling a proactive service appointment. For example, if a service outage causes a spike in cases impacting a subset of customers, trigger a flow that creates an incident and notifies all impacted customers. For steps, see [Proactive Asset Service Setup](https://help.salesforce.com/s/articleView?id=xcloud.pfs_setup.htm&type=5&language=en_US).