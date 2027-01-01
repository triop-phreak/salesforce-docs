---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f86bd670aecaa3e944b28ed4ef9427a3aaa9d2c118554d12bc60d3e49a51cfcc
title: Data Services Billable Usage Types for Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_usage_types.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_usage_types.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 590a00d4a0b9cda109897e2eef34beff87d0c8814ad874ef2858c3b355263f54
description: Usage of certain Data 360 features impacts credit consumption. If you purchased credits before February 24, 2026, your org consumes Data Services credits for Data 360 services. Orgs purchasing or renewing after February 24, 2026 can have either Data Services or Flex Credits. To monitor your usage in these Data Services usage categories, access your org’s Digital Wallet. If your org has a Data 360 Profiles-type license, some usage types aren't consumed. For more information on how usage is billed, refer to your contract or contact your account executive.
products:
  - Data 360
release: "264"
---
# Data Services Billable Usage Types for Data 360

Usage of certain Data 360 features impacts credit consumption. If you purchased credits before February 24, 2026, your org consumes Data Services credits for Data 360 services. Orgs purchasing or renewing after February 24, 2026 can have either Data Services or Flex Credits. To monitor your usage in these Data Services usage categories, access your org’s Digital Wallet. If your org has a Data 360 Profiles-type license, some usage types aren't consumed. For more information on how usage is billed, refer to your contract or contact your account executive.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note If your Data 360 orgs operate under a Customer Data Platform license, refer to [Customer Data Platform Billable Usage Calculations](https://help.salesforce.com/s/articleView?id=data.c360_a_billing.htm&release=264.0.0&type=5 "Previously named Customer Data Platform orgs are billed based on contracted entitlements. Understanding which usage is included for billing helps you make data management decisions.") instead.

Review your org’s licenses and Digital Wallet to determine how your org is billed.

- If your org operates Data 360 under a Customer Data Platform license, \* refer to [Customer Data Platform Billable Usage Calculations](https://help.salesforce.com/s/articleView?id=data.c360_a_billing.htm&language=en_US&type=5) instead.
- If your org operates under a Data Cloud license and has an active Data Services consumption card, refer to Data Services Billable Usage Types for Data 360 instead. If you also have a Data 360 Profiles license, some usage is unmetered. Refer to Data 360 License Billing Considerations for details.
- If your org operates Data 360 under a Data Cloud license but doesn’t have an active Data Services consumption card, this article describes how credits are consumed.

The number of credits consumed is based on the number of units of each usage type used multiplied by the multiplier listed on the rate card for the usage type.

Actual usage is summed for each usage type and credits are decremented at a fractional rate. The minimum number of credits decremented from a usage type is 1, where fractional usage amounts to 1 or more credits over the monthly billing period.

In Digital Wallet, Data 360 consumption for customers with Data Services is tracked on the following consumption cards.

## Data 360 Profiles Licenses

If a Data 360 Profiles or Data 360 Enterprise Profiles license is added to your Data 360 org, some features stop consuming credits. Refer to Data 360 Profiles License Billing and Limits for more details or review the feature’s Billing Considerations article.

## Data Service Usage

Service usage calculations are based on records processed, queried, or analyzed. Service usage applies to Data 360, Data 360 for Marketing, and Data 360 for Tableau customers.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52053e105">Billing Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52053e108">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Internal Data Pipeline</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">
              <p>Usage is calculated based on the number of
                rows of structured data ingested from Salesforce via the Salesforce CRM connector, Marketing
                Cloud connector, B2C Commerce CDP connector, Salesforce B2C Commerce Intelligence connector,
                and Marketing Cloud Personalization connector. </p>
              <p style="margin-bottom:0;">As of August 7, 2025, usage of this type
                is included with Data 360 and doesn't consume credits. For details, see <a href="https://help.salesforce.com/s/articleView?id=release-notes.rn_cdp_2025_idp_free.htm&amp;release=256&amp;type=5&amp;language=en_US" target="_blank">Ingest Salesforce Data into Data 360 for
                  Free</a>.</p>
            </td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Batch Data Pipeline (External Data Pipeline)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">Usage is calculated based on the number of rows
              batch data processed by Data 360 data streams across all connectors, with the exception of
              structured data ingested via the Internal Data Pipeline.</td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Streaming Data Transforms</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">
              <p>Usage is calculated based on the number of
                rows read. </p>
              <p style="margin-bottom:0;">When performing joins, the number of rows read is calculated by multiplying
                the number of records from the streaming input object by the number of joined
                objects.</p>
            </td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Batch Data Transforms</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">
              <p>Usage is calculated based on the higher of the
                number of rows read or number of rows written.</p>
              <p style="margin-bottom:0;">For incremental batch data transforms,
                after the first time a transform runs, usage is based on the number of rows that have
                changed since the previous run.</p>
            </td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Streaming Data Pipeline (External Data
              Pipeline)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">
              <p>Usage is calculated based on the number of
                rows of streaming data processed by Data 360 across all data streams with stream processing,
                with the exception of structured data ingested via the Internal Data Pipeline. </p>
              <p style="margin-bottom:0;">Data
                streams that report usage with this usage type include streams created by the Website and
                Mobile App connector and streaming ingestion API. When you use ingestion API in bulk mode,
                it uses the Batch Data Pipeline usage type instead.</p>
            </td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Unstructured Data Processed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">
              <p>Usage is calculated based on the amount
                of unstructured data that is processed without using AI assisted content processing and
                extraction. For example, if the search index processes 100 PDF documents that are 1 MB each,
                usage is calculated as 100 MB. If the search index processes five audio/video files that are
                on average 100MB each, usage is calculated as 500MB. </p>
              <p>In Data 360, unstructured data may
                be chunked and vectorized using an embedding model. Usage is computed only once across both
                these activities. For example, if one 100 MB PDF document is chunked and vectorized, usage
                is computed as 100 MB, not as 200MB.</p>
              <p style="margin-bottom:0;">If you create a search index that uses a data
                model object (DMO) as a data source and select Text data type fields from the DMO, all
                strings from those fields are indexed and the sum total of all bytes processed is reported
                as Unstructured Data Processed.</p>
            </td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Intelligent Processing</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">Usage is calculated based on the amount of
              unstructured data that is processed using AI-assisted features such as LLM-based parsing,
              LLM-based visual data preprocessing, image processing, Enriched Indexing, and Intelligent
              Context.</td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Data Share Rows Shared (Data Out)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">
              <p>Usage is calculated based on the total number
                of records processed when you first create a data share and link to a data share target.
                This applies only to the initial full batch of data; subsequent incremental changes don't
                count toward this usage type.</p>
              <p style="margin-bottom:0;">For data sharing between Data 360 orgs, this usage type
                isn’t applicable to the source org. </p>
            </td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Data Federation or Sharing Rows
              Accessed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">
              <p>For data federation, usage
                is calculated based on the number of records retrieved from the source. For a data share,
                usage is calculated based on the number of rows returned to fulfill an external data lake’s
                request. The number of rows accessed depends on the structure of the query and isn’t the
                same as the number of rows in the source data.</p>
              <p>For data sharing between Data 360 orgs,
                this usage type applies to the target org for all queries. </p>
              <p style="margin-bottom:0;">For external data shares,
                this usage type applies only to cross-cloud and cross-region queries. There’s no credit
                consumption if the query originates from the same region and the same cloud.</p>
            </td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Private Connect Data Processed</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">Usage is calculated based on the volume of data in
              GBs that are transferred over the private network route. This applies to the transfer of
              data into Data 360 and the transfer of data to an external data source.</td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Batch Profile Unification</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">
              <p>Usage is calculated based on the number of
                source profiles processed by an identity resolution ruleset. After the first time a ruleset
                runs, only new or modified source profiles are counted. A source profile is an individual
                and their related records, such as contact points and party identifiers, which are included
                in the identity ruleset.</p>
              <p style="margin-bottom:0;">For example, modified means deleted profiles, or profiles marked
                as suppressed via Consent API preferences.</p>
            </td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Sub-second Real-Time Events</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">
              <p>Usage is calculated based on the sum of the number of profile events, engagement events,
                and API calls processed in the sub-second real-time layer, including accelerated data
                ingest, web and mobile SDKs traffic, server to server API traffic, and real-time ingestion
                API. Profile events, engagement events, and API calls are processed in the real-time layer
                if they are associated with a real-time data graph. </p>
              <p style="margin-bottom:0;">For example, if 3 profile events, 10 engagement events, and 20 API calls are processed
                during a particular billing period, the total processed is 33.</p>
            </td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Batch Calculated Insights</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">
              <p>Usage is calculated based on the number of
                records in all underlying objects used in creating the Calculated Insight each time it
                runs.</p>
              <p style="margin-bottom:0;">The number or underlying object records takes into account data space filters. If
                there are no changes to the underlying objects, there will be no charge for the Insight job
                processing. In the case an object is used multiple times in the Insight definition, the
                records processed will only be counted once. </p>
            </td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Streaming Calculated Insights</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">Usage is calculated based on the number
              of records processed. </td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Inferences</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">Usage is calculated based on the number of unique
              inferences produced by a predictive model. A single inference includes one prediction and,
              optionally, one or more prescriptions and one or more top predictors. Inferences are
              consumed for any predictive AI model used, whether internal (built in Einstein Studio AI) or
              external (Bring Your Own Model).</td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Data Queries</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">
              <p>Usage is calculated based on the number of records
                processed. </p>
              <p>The count of records processed depends on the structure of a query as well as
                other related factors such as the total number of records in the objects being
                queried.</p>
              <p style="margin-bottom:0;">When an object is queried in the context of a data space, the number of rows
                processed is based on the total number of processed rows in the source object, not the
                number of rows pertaining to the particular data space.</p>
            </td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Streaming Actions (including lookups)</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">Usage is calculated based on the number of records
              processed. A lookup is an enrichment from a related object.</td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Segmentation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">Usage is calculated based on the number of records
              processed. </td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Batch Activations</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">Usage is calculated based on the number of records
              processed.</td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Activate DMO - Streaming </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">
              <p>Usage is calculated based on the number of records
                processed in the data model object (DMO). Records processed are based on the number of new
                records created or updated in the DMO per Activation. </p>
              <p style="margin-bottom:0;">If a data graph is being used with
                the activation, the number of records processed will be doubled in the final calculation.
                For example, when a data graph is being used with the activation, if there is 1 new record
                change in the DMO, this will count as 2 records processed.</p>
            </td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Code Extension</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">Usage in this type is measured in Compute Units. The
              number of Compute Units consumed per hour depends on the compute size selected. The total
              number of Compute Units is calculated based on the hourly consumption rate and the total
              compute time your code consumes. </td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e105 ">Accelerated Data Queries</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e108 ">As of August 16, 2024, usage is no longer
              billed to this category.</td>

          </tr>
        </tbody>
      </table>

## Data Storage Allocation

Storage refers to the amount of data stored in Data 360. Storage used outside of Data 360, such as data stored on the Salesforce Lightning Platform, isn't counted toward this limit. Storage usage applies to Data 360, Data 360 for Marketing, and Data 360 for Tableau customers.

 
| Billing Category | Description |
| --- | --- |
| Storage Beyond Allocation | Usage is calculated based on the amount of storage used above the amount allocated. |

## Data Spaces

Data space usage applies to Data 360, Data 360 for Marketing, and Data 360 for Tableau customers.

 
| Billing Category | Description |
| --- | --- |
| Data Spaces | Usage is calculated based on the number of data spaces beyond the default data space. |

## Segmentation and Activation

As of September 4, 2025, this consumption card is no longer in use. Usage consumed by the Segmentation, Batch Activations, and Activate DMO - Streaming usage types after September 4, 2025 is recorded against the same usage types on the Data Services card.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52053e491">Billing Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52053e494">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e491 ">Segmentation</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e494 ">Usage is calculated based on the number of records
              processed. </td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e491 ">Batch Activations</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e494 ">Usage is calculated based on the number of records
              processed.</td>

          </tr>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e491 ">Activate DMO - Streaming </td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e494 ">
              <p>Usage is calculated based on the number of records
                processed in the data model object (DMO). Records processed are based on the number of new
                records created or updated in the DMO per Activation. </p>
              <p style="margin-bottom:0;">If a data graph is being used with
                the activation, the number of records processed will be doubled in the final calculation.
                For example, when a data graph is being used with the activation, if there is 1 new record
                change in the DMO, this will count as 2 records processed.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Ad Audiences Service Usage

Service usage calculations for ad audiences are based on the number of audiences.

 
| Billing Category | Description |
| --- | --- |
| Ad Audiences | Usage is calculated based on the number of ad audience targets. |

## Data 360 Real-Time Profiles

Service usage calculations for real-time service is based on the number of records associated with real-time data graphs.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:66.66666666666666%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52053e601">Billing Category</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d52053e604">Description</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">

            <td data-label="Billing Category" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e601 ">Sub-second Real-Time Profiles &amp;
              Entities</td>

            <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d52053e604 ">
              <p> Usage is calculated based on the total
                number of unique and active visitors during the billing month. Each unique visitor is
                counted only once per month, regardless of how many times they appear or engage.</p>
              <p style="margin-bottom:0;">For
                example, if 1 million unique visitors become active each day for 30 days, the total count
                is 1 million unique active visitors for that month.</p>
            </td>

          </tr>
        </tbody>
      </table>

#### See Also

- [_Salesforce.com_: Data Cloud Data Services Rate Card](https://www.salesforce.com/products/platform/customer-data-cloud/services/)