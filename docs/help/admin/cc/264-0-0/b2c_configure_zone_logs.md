---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 729ef49ed7a38e9513dd8b3ba4add9ef0bd09f5d4df69f70a9d0b87c3282f326
title: Logpush and Logpull for an eCDN Zone
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/cc/264-0-0/b2c_configure_zone_logs.md
canonical_url: https://help.salesforce.com/s/articleView?id=cc.b2c_configure_zone_logs.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5fe16b578187a206287a6e8e6b7e8741c8c6f44df74f19c9f86caac2bae29dcd
description: Stream B2C Commerce eCDN request, security, and Page Shield logs to your own storage or observability platform (Amazon S3, Google Cloud Storage, Azure Blob Storage, Datadog, or Splunk), or download recent logs on demand, all from the Logs tab on the Configure Zone screen in Business Manager.
products:
  - Commerce
  - B2C Commerce
release: "264"
---
# Logpush and Logpull for an eCDN Zone

Stream B2C Commerce eCDN request, security, and Page Shield logs to your own storage or observability platform (Amazon S3, Google Cloud Storage, Azure Blob Storage, Datadog, or Splunk), or download recent logs on demand, all from the Logs tab on the Configure Zone screen in Business Manager.

[Which Salesforce Commerce Product Do I Have?](https://help.salesforce.com/s/articleView?id=commerce.comm_what_product.htm&language=en_US)

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note Logpush and Logpull aren't available on SCAPI zones. See [SCAPI Zone Support for B2C Commerce](https://help.salesforce.com/s/articleView?id=cc.b2c_scapi_zone.htm&release=264.0.0&type=5 "A SCAPI zone is the Salesforce-managed eCDN zone that fronts Salesforce Commerce API (SCAPI) traffic. Starting with B2C Commerce 26.10, the Production instance includes a subset of eCDN security controls and analytics for this zone in Business Manager and the CDN API, with no support case required.").

## How Logpush and Logpull Differ

The Logs tab is split into two sections.

- **Logpush**: Continuously stream eCDN logs to a customer-owned destination. Logpush jobs deliver logs on a schedule, and each zone supports up to 2 active Logpush jobs, one per dataset.
- **Logpull**: Download recent eCDN request logs on demand. Logpull retains logs for 7 days.

![Logs tab showing Logpush and Logpull sections](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/cc/b2c_merchandiser_administrator/images/b2c_ecdn_configure_zone_logs_logpull.png)

For the other controls on the Configure Zone page, see [eCDN Zone Settings in Business Manager](https://help.salesforce.com/s/articleView?id=cc.b2c_configuring_a_zone.htm&release=264.0.0&type=5 "Use the Configure Zone screen in Business Manager to manage settings for an embedded CDN (eCDN) zone for B2C Commerce, including certificates, security rules, performance, custom pages, notifications, and logs.").

## Supported Destinations and Datasets

Logpush delivers to these destinations.

- **Amazon S3**: Push logs as gzip-compressed batches to an S3 bucket.
- **Google Cloud Storage**: Push logs to a GCS bucket.
- **Azure Blob Storage**: Push logs to an Azure storage container.
- **Datadog**: Stream logs directly to a Datadog site.
- **Splunk**: Stream logs to a Splunk HEC (HTTP Event Collector) endpoint.

Logpush supports these datasets.

- **HTTP Requests**: Edge HTTP request log records.
- **Firewall Events**: Security events evaluated by WAF, rate limiting, and managed rules.
- **Page Shield Events**: Page Shield script and connection events.

For the fields each destination type requires, see [eCDN Logpush Destination Settings](https://help.salesforce.com/s/articleView?id=cc.b2c_ecdn_logpush_destination_settings.htm&release=264.0.0&type=5 "Required and optional fields for each eCDN Logpush destination type on your B2C Commerce storefront: Amazon S3, Google Cloud Storage, Azure Blob Storage, Datadog, and Splunk.").

## The Logs Tab Isn't Showing

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-cc-b2c_merchandiser_administrator-264-0-0-production-enus/a2a2b5f8-dcd7-4095-9d34-16343e7a0f0e/images/icon_note.png)

Note If you don't see the Logs tab or the Logpush section described in these guides, ask your admin or your Salesforce representative to enable the new Configure Zone screen for your instance.

- **[Create a Logpush Job](https://help.salesforce.com/s/articleView?id=cc.b2c_create_ecdn_logpush_job.htm&release=264.0.0&type=5)**  
    Create a Logpush job to stream eCDN request, security, and Page Shield logs from your B2C Commerce storefront continuously to a customer-owned destination. The New Logpush Job wizard walks through destination setup and job configuration in two steps.
- **[Manage Logpush Jobs](https://help.salesforce.com/s/articleView?id=cc.b2c_manage_ecdn_logpush_jobs.htm&release=264.0.0&type=5)**  
    Pause, edit, or delete the eCDN Logpush jobs configured for a zone on your B2C Commerce storefront. The Logpush table on the Logs tab lists every job configured for the zone, with a header counter such as Logpush (2) and You have used 2 out of 2 Logpush jobs.
- **[Download Logs with Logpull](https://help.salesforce.com/s/articleView?id=cc.b2c_download_ecdn_logs_logpull.htm&release=264.0.0&type=5)**  
    Use Logpull to download recent eCDN request logs for a zone on your B2C Commerce storefront on demand. Logs are available for the past 7 days only.
- **[eCDN Logpush Destination Settings](https://help.salesforce.com/s/articleView?id=cc.b2c_ecdn_logpush_destination_settings.htm&release=264.0.0&type=5)**  
    Required and optional fields for each eCDN Logpush destination type on your B2C Commerce storefront: Amazon S3, Google Cloud Storage, Azure Blob Storage, Datadog, and Splunk.