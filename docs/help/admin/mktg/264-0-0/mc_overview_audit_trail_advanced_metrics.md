---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a88b8b8c6ba438b8a5ec384c513b54c76f97be3d9a8315b7766e172e31e0bf7d
title: Advanced Audit Trail Metrics
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_overview_audit_trail_advanced_metrics.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_overview_audit_trail_advanced_metrics.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72a2ddcacd6201fbe4dfafaa30e09e047a73889c9f1220a76bcbd75a955d035a
description: Advanced Audit Trail is available as an add-on. It includes all the metrics that Basic Audit Trail provides, and extra metrics related to channels, sites, analytics, and automations. Advanced Audit Trail retains data for 60 days.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Advanced Audit Trail Metrics

Advanced Audit Trail is available as an add-on. It includes all the metrics that Basic Audit Trail provides, and extra metrics related to channels, sites, analytics, and automations. Advanced Audit Trail retains data for 60 days.

For more information about adding Advanced Audit Trail to your account, contact your account executive.

## Setup Metrics

Advanced Audit Trail logs all the [setup metrics that Basic Audit Trail logs](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_audit_trail_basic_metrics.htm&release=264.0.0&type=5 "Basic Audit Trail provides fundamental security-related metrics. With Basic Audit Trail, Marketing Cloud Engagement retains 30 days of data. Basic Audit Trail is on by default in all accounts."), and also includes these metrics:

- User agents
- Session IDs
- Changes to business units

## Email Studio Metrics

Advanced Audit Trail logs the username and timestamp for edits to Email Studio content.

## CloudPages Metrics

Advanced Audit Trail logs the username and timestamp for these actions on CloudPages content and collections:

- Creation
- Modification
- Publishing
- Unpublishing
- Deletion

## MobilePush Metrics

Advanced Audit Trail logs the username and timestamp for changes to MobilePush content.

## MobileConnect Metrics

Advanced Audit Trail logs the username and timestamp for successful edits to SMS content. It doesn’t log failed SMS edits, and doesn’t provide a before-and-after comparison of successful edits.

## Google Analytics Integration Metrics

Advanced Audit Trail logs these changes to your Google Analytics Integration configuration:

- Linking or unlinking a Google Analytics account to Marketing Cloud Engagement
- Linking or unlinking a Marketing Cloud Engagement account to Google Analytics
- Changes to the Google Analytics Account, Property, and Views configuration
- Changes to UTM parameters

## Journey Builder and Automation Studio Metrics

Advanced Audit Trail logs the user and action for these journey and automation events:

- Automation: start, stop, pause, schedule, delete, copy, and skip
- Schedule: delete, pause, update, and update time
- Activity: save and update
- File trigger: publish and delete
- Notification: update and delete
- File transfer, data copy, data import, query, script, extracts, reports, wait, and data verification activities: create, update, and delete
- Journey entry: audience and event trigger
- GroupConnect: send

## Data Extension Metrics

Advanced Audit Trail logs the username and timestamp for these data extension events:

- Viewing data in a data extension
- Creating an import definition in Email Studio, Contact Builder, or Automation Studio
- Creating an import definition with REST API
- Creating an export definition in Email Studio or Contact Builder

#### See Also

- [Audit Trail](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_audit_trail.htm&release=264.0.0&type=5 "View Marketing Cloud Engagement access and activity records with Audit Trail. Pull Audit Trail records in Automation Studio data extracts or by using REST API. Analyze the information from Audit Trail in your preferred tools or archive it for later reference.")
- [Basic Audit Trail Metrics](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_audit_trail_basic_metrics.htm&release=264.0.0&type=5 "Basic Audit Trail provides fundamental security-related metrics. With Basic Audit Trail, Marketing Cloud Engagement retains 30 days of data. Basic Audit Trail is on by default in all accounts.")