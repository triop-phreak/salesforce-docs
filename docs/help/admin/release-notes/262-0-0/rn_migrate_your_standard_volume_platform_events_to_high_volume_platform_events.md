---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7f3ad2f6a04e46789d2f2aa799d64b241d9dfd3b7dcef675da68e4035c0f9d0b
title: Migrate your Standard Volume Platform Events to High Volume Platform Events
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_migrate_your_standard_volume_platform_events_to_high_volume_platform_events.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_migrate_your_standard_volume_platform_events_to_high_volume_platform_events.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cea46147e4351952ba80e8b81b68edc664d390270887372f4de734d8c50b6e0c
description: Starting in Winter ‘27, Salesforce no longer supports standard volume platform events. To help you transition your standard volume platform events to high volume platform events, Salesforce has created a migration tool. If you don’t run the migration tool, your standard volume platform events won’t be migrated to high volume platform events. You can use either the Tooling API or the Metadata API to run the migration, which typically takes about 10–15 minutes to complete, but may run for as long as 24 hours in rare situations. Before starting a migration, first ensure that all publish activity has stopped and all subscribers, including triggers and flows, are done processing. While the migration is running, publishes won’t work and you’ll be unable to create new triggers or flows until the migration finishes. You will receive an email once the migration is complete.
products:
  - Cross Cloud
release: "262"
---
# Migrate your Standard Volume Platform Events to High Volume Platform Events

Starting in Winter ‘27, Salesforce no longer supports standard volume platform events. To help you transition your standard volume platform events to high volume platform events, Salesforce has created a migration tool. If you don’t run the migration tool, your standard volume platform events won’t be migrated to high volume platform events. You can use either the Tooling API or the Metadata API to run the migration, which typically takes about 10–15 minutes to complete, but may run for as long as 24 hours in rare situations. Before starting a migration, first ensure that all publish activity has stopped and all subscribers, including triggers and flows, are done processing. While the migration is running, publishes won’t work and you’ll be unable to create new triggers or flows until the migration finishes. You will receive an email once the migration is complete.

**Where:** This change applies to Developer, Enterprise, Performance, and Unlimited editions.