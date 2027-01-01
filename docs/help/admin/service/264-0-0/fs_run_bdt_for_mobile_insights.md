---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 06a91f20e52290a184fd44d69609e35b531c0c63964e7003ea0ebe4f5fb8edaa
title: "Sync Your Mobile Metrics: Run Your Mobile Batch Data Transform"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_run_bdt_for_mobile_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_run_bdt_for_mobile_insights.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40ba5599f77fd80011b0037522b7d786972e68b5008b37a9e60080ca5cc951f2
description: Complete the setup of Mobile Insights by running batch data transforms to sync and activate your application versions and device models data.
products:
  - Field Service
release: "264"
---
# Sync Your Mobile Metrics: Run Your Mobile Batch Data Transform

Complete the setup of Mobile Insights by running batch data transforms to sync and activate your application versions and device models data.

The batch data transform processes your app version and device model data to create real-time metrics for field service admins.

## Step One: Choose your Data Sync Method

Select a sync method based on your business needs.

First, choose the run type that fits your data volume:

- **Incremental mode**: Use this default mode to process only new data and save resources.
- **Full mode**: Use this mode for a complete refresh. The system runs this under specific conditions, but you can force a Full run manually. Review the Batch Transform Run Types for details.

Next, decide how frequently you want the data to update:

- **Run On-Demand**: Choose this option to populate the app right away for testing or deployment.
- **Automate with Schedules**: Choose this option to set up an ongoing routine so technicians always have fresh data without manual effort.

## Step Two: Run your Batch Data Transform

Organizations with multiple installed instances of the app have multiple versions of these transforms. To avoid running the wrong instance and incurring unnecessary data charges, always use the content from your latest successful app installation.

- **Find your specific batch data transform**s: Navigate to Setup > App Hub > Apps, then click on your specific app to identify the correct instance name.
- **Open the matching transforms in Data Cloud**: Go to Data Cloud > Data Transforms and select the transforms that match your verified instance name from either the list view or the detail page.
- **Activate the transforms**: Activate both the All App Versions and All Device Models transforms for that specific instance. Depending on your needs, you can [run a data transform on-demand](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_run.htm&type=5&language=en_US) for immediate updates or learn how to [schedule a batch transform](https://help.salesforce.com/s/articleView?id=data.c360_a_batch_transform_schedule.htm&type=5&language=en_US) for automated routines.

## Step Three: Monitor for Success

Track your data flow through the built-in monitoring system. Review the documentation to monitor your transform status for health, history, and current states. Verify that the status shows Success to confirm your data is in the Mobile Insights app.