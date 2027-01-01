---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3f23b759331cd01877331834030a6f1cbf7aa69c84bfb8e5c7c71c65389f2dd5
title: Seeding Recurring Activities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/seeding_o_recurring_activities.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.seeding_o_recurring_activities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5d4350b5a009b81ede159b4dfffa31a08713accba146ba9c8a5b2768265fa4f8
description: When you seed recurring activities in Salesforce, you can automatically schedule and manage activities that occur repeatedly. By automating the creation of events or tasks that occur at specific times, you can make your work processes more efficient, cut down on manual work, and keep your activity management consistent.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Seeding Recurring Activities

When you seed recurring activities in Salesforce, you can automatically schedule and manage activities that occur repeatedly. By automating the creation of events or tasks that occur at specific times, you can make your work processes more efficient, cut down on manual work, and keep your activity management consistent.

## Overview

A recurring activity is an activity that is scheduled to repeatedly occur. In Salesforce, a recurring activity is comprised of a series of recurring records. The specific recurring Salesforce activities of interest are the Event object and the Task object. See [Event](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_event.htm) and [Task](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_task.htm) in the Salesforce Object Reference Guide.

- An Event object represents an event in the calendar.
- A Task object represents a business activity, such as making a phone call or other to-do items.

## Salesforce Classic

With Salesforce Classic, the following issues impact the seeding of recurring activities:

- A recurring activity is comprised of a parent record and a series of recurring child records.
- When adding recurring activities to a seeding template, you do not need to explicitly filter the series of recurring child records, as the Seeding application automatically ignores these records.
    - Salesforce automatically creates in the destination the relevant series of recurring child records that reference the parent record.
    - The Seeding application does not support the seeding of only the series of recurring child records without the parent record.
- A series of recurring child records that Salesforce automatically creates/updates/deletes in the destination are not counted in the Seeding application’s Seeding Report.
- API Use
    - The Seeding application uses Rest API to update parent records.
    - When the Seeding application deletes parent records, it uses a single Bulk API call per parent record. This may consume your Salesforce Bulk jobs quota.

## Lightning Experience

With Lightning Experience, the following issues impact the seeding of recurring activities:

- A recurring activity is comprised of a series of recurring records. There is no parent record for a recurring activity (as there is in Classic Salesforce).
- Series of recurring records are seeded in the destination. However, these records are no longer related, and each record becomes a standalone activity.
- API Use
    - The Seeding application uses Rest API to update recurring records.
    - When the Seeding application deletes recurring records, it uses a single Bulk API call per record. This may consume your Salesforce Bulk jobs quota.