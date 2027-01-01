---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: da5f4e0df6ba279a686cfc33edd94bc70fe414bc534292e65e681d2253f7ac40
title: Follow Steps to Ingest Google Analytics into Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_ga_task_steps.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_ga_task_steps.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e44d56dfc600f4a1a8e0fd915d4658462b09ff87c2aabcc85c877c1c3a3bbfa3
description: Connect your CRM and Google Analytics data in Data 360 using the following configurations. This multi-step solution includes multiple roles and permission sets to complete steps in Data 360, Sales Cloud or Service Cloud, CRM Analytics, and Google Analytics.
products:
  - Data 360
release: "264"
---
# Follow Steps to Ingest Google Analytics into Data 360

Connect your CRM and Google Analytics data in Data 360 using the following configurations. This multi-step solution includes multiple roles and permission sets to complete steps in Data 360, Sales Cloud or Service Cloud, CRM Analytics, and Google Analytics.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

![bookmark icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/data_cloud/images/bookmark_60.png) Bookmark this page or keep it open in a separate window to refer to this topic.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Steps and links outside of Salesforce content may not be updated or accurate.

## Step 1: Connect Google Analytics Data to Google BigQuery

Start by connecting the Google Analytics Connector to Google BigQuery. 

1. Set up BigQuery Export in Google APIs Console (Google Analytics Administrator—5 minutes).
2. [Link BigQuery to Google Analytics](https://support.google.com/analytics/answer/3416092?hl=en#step3) in Google Analytics (Google Analytics Administrator—5 minutes).

## Step 2: Link Salesforce Data with Google Analytics

Linking Salesforce data with Google Analytics data ensures that you have access to the most up-to-date information. To link this data, create a connection to link Google Analytics data to the CRM Analytics Data Manager.

1. To sync Google Analytics data to CRM Analytics in CRM Analytics Data Manager, create a [Google Analytics 4 Connection](https://help.salesforce.com/s/articleView?id=analytics.bi_integrate_connectors_ga4_settings.htm&type=5&language=en_US) in CRM Analytics (System Admin or Data Cloud Architect-5 minutes).
2. Filter out data activity for authenticated users that is ingested into Data 360 with the Measurement Protocol User-ID (UID) integration method. From the Google page, [Measurement Protocol](https://developers.google.com/analytics/devguides/collection/protocol/ga4) (Google Analytics 4) learn how to use measurement protocols to record events to Google Analytics for use in reports.
3. [Set up User-ID](https://support.google.com/analytics/answer/3123666?hl=en&ref_topic=3123660#zippy=%2Cin-this-article) and then implement it in your tracking code in Google Analytics (Google Analytics Editor—5 minutes).

## Step 3: Set Up the Google Cloud Storage Connection

Now connect Google Cloud Storage to Data 360.

[Set Up a Google Cloud Storage Connection](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-set-up-gcs-connection.html) in Data 360 (Data Cloud Architect—5 minutes).

## Step 4: Import Data from Google Cloud Storage

Ingest and map data into Data 360.

1. [Create a Google Cloud Storage Data Stream](https://developer.salesforce.com/docs/data/data-cloud-int/guide/c360-a-gcs-data-streams.html) in Data 360 (Data Cloud Architect—5 minutes).
2. [Map the fields to a data model object (DMO)](https://help.salesforce.com/s/articleView?id=data.c360_a_map_custom_data_model_objects.htm&type=5&language=en_US) in Data 360 (Data Cloud Architect—5 minutes).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note  If you’re bringing custom attributes into Data 360 from Google Analytics, create custom DMOs to support those attributes. See [Create a Custom Data Model Object from an Existing Data Model Object](https://help.salesforce.com/s/articleView?id=data.c360_a_create_custom_dmo_from_existing.htm&type=5&language=en_US) in Salesforce Help.

## Step 5: Schedule Recurring Queries in Google BigQuery

After you bring data from Google Analytics to Salesforce Data 360, we recommend scheduling queries in BigQuery to bring only incremental data into Data 360.

[Link BigQuery to Google Analytics](https://support.google.com/analytics/answer/3416092?hl=en#step3) in Google Analytics (Google Analytics Administrator—5 minutes).

Considerations

- When you create or update a query schedule, the scheduled time for the query is converted from your local time to UTC. Your query’s schedule is still shown in your local time zone.
- The Google Cloud console doesn’t support changing the credentials used in a scheduled query to a service account.
- Cross-region queries aren’t supported.