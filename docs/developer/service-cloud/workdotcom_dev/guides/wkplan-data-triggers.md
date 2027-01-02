---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 0905bcd65cb0218b83a5433337f87d5e193ede7e42a92c91b74b0e5bee2cf855
title: Workplace Strategy Planner Data Triggers
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/service-cloud/workdotcom_dev/guides/wkplan-data-triggers.md
canonical_url: https://developer.salesforce.com/docs/service/workdotcom-dev/guide/wkplan-data-triggers.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 79fc6b3e7317c282167957611efeb8e987a33652fc5019aa21e3ac2a7ec480c0
products:
  - Work.com
---

# Workplace Strategy Planner Data Triggers

When the Workplace Strategy Planner managed package is installed into an org, data triggers on Crisis, Location, and Location Assessment are added.

## Crisis Trigger

When a crisis record is created or updated, wkplan\_\_CrisisTrigger executes and creates a location assessment record for each location associated with the crisis. This trigger also executes when installing the Workplace Strategy Planner managed package, and creates a location assessment record for each workplace location associated with a crisis.

## Location Trigger

When a location record is created, wkplan\_\_LocationTrigger executes and creates a location assessment record for each location associated with a crisis. This trigger also executes when installing the Workplace Strategy Planner managed package, and creates a location assessment record for each workplace location associated with a crisis.

## Location Assessment Trigger

The wkplan\_\_LocationAssessmentTrigger creates a unique value to the index field, location assessment name, when a location assessment record is created after installing the Workplace Strategy Planner package in an org.

## Enable and Disable Triggers

By default, all Workplace Strategy Planner triggers are enabled in your org. Although it’s possible to disable any of these triggers, we recommend that they remain enabled.

If you disable either the wkplan\_\_CrisisTrigger or the wkplan\_\_LocationTrigger, location assessment records aren’t created automatically for any new location or crisis. If you decide to disable and re-enable either trigger, manually create location assessment records for any crisis and location pair created in your org while the trigger was disabled.

If you disable the wkplan\_\_LocationAssessmentTrigger, you can duplicate location assessment records for crisis and location pairs. If you disable and re-enable this trigger, manually review and delete any duplicate location assessment records that were created while the trigger was disabled.
