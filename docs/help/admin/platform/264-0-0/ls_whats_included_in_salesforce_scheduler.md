---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: cca6f612da7d7ed81a9d74e482a8315a248738dab96af2e16cb2fa929ea01666
title: What’s Included in Salesforce Scheduler
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/ls_whats_included_in_salesforce_scheduler.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.ls_whats_included_in_salesforce_scheduler.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 81a489bd1deb014bb057cc83bdfcb3e078dd3be12fc6851d16249edd1e0ce582
description: Salesforce Scheduler provides the objects required for appointment scheduling and an app that makes it easy to set up Salesforce Scheduler. It provides preconfigured, customizable flows and rules that provide appointment booking experience. It also provides business APIs to create appointment booking experiences.
products:
  - Scheduler
  - Salesforce Platform
release: "264"
---
# What’s Included in Salesforce Scheduler

Salesforce Scheduler provides the objects required for appointment scheduling and an app that makes it easy to set up Salesforce Scheduler. It provides preconfigured, customizable flows and rules that provide appointment booking experience. It also provides business APIs to create appointment booking experiences.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

## Standard Salesforce Objects

Salesforce Scheduler provides access to a suite of standard objects that you can find in Setup and as tabs in Salesforce. These objects make up the core Salesforce Scheduler features, including appointments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note Not all object fields are shown in this data model diagram. Check out the [Object Reference](https://developer.salesforce.com/docs/atlas.en-us.salesforce_scheduler_developer_guide.meta/salesforce_scheduler_developer_guide/salesforce_scheduler_objects_overview.htm) for object fields and their descriptions.

![data model](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_data_model.png)

View the [Salesforce Scheduler data model](https://developer.salesforce.com/docs/platform/data-models/guide/salesforce-scheduler.html) in the Salesforce Developer documentation.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/images/icon_note.png)

Note Salesforce Scheduler shares some of these objects with Salesforce Field Service.

## The Salesforce Scheduler Setup App

The Salesforce Scheduler Setup app provides the Salesforce Scheduler objects in one place (as object tabs) and makes it easier for administrators to create, configure, and manage object records. Assign the Salesforce Scheduler Setup app to an admin profile.

![The Salesforce Scheduler Setup app.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_whats_included_in_salesforce_scheduler_setup_app.png)

## Appointment Flows

Salesforce Scheduler includes standard flows to provide appointment booking experiences. Use the provided flows directly, or clone and customize the flows according to your needs.

![Standard Flows provided by Salesforce Scheduler.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-scheduler-264-0-0-production-enus/c9706821-19c1-4c8a-8652-92102d154a9c/scheduler/images/ls_whats_included_in_salesforce_scheduler_flows.png)

## Default Appointment Scheduling Policy

Scheduling policies are sets of rules that help you find the best service resources (attendees) and timeslots for an appointment. Salesforce Scheduler provides the Default Appointment Scheduling Policy. You can edit the Default Appointment Scheduling Policy and select the rules that you want to enforce during appointment scheduling. You can also create and use custom scheduling policies.

## Business APIs

Salesforce Scheduler provides business APIs to build appointment scheduling applications. These resources include REST APIs, Connect REST APIs, Salesforce Platform Events, and Apex classes.