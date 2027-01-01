---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a2e392269e1e671d2b44786764cfcf65a2e67a1bf38b614d0eef045ee9198bd6
title: Salesforce Objects Excluded from Exports
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/administration_o_backup_export_excluded_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.administration_o_backup_export_excluded_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2ce07a2b0ddd24963065ed1ed505d8ffd15e2bf40940c7b2fce0bf94163a674e
description: Some objects are skipped when exporting to Endpoints in MySQL, Amazon S3, Azure Blob, or Snowflake Data Warehouse.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Salesforce Objects Excluded from Exports

Some objects are skipped when exporting to Endpoints in MySQL, Amazon S3, Azure Blob, or Snowflake Data Warehouse.

## Objects Excluded from Export to EndPoints

Salesforce objects excluded from export to MySQL, Amazon S3, Azure Blob, or Snowflake Data Warehouse include:

- AccountPartner
- AccountUserTerritory2View
- ApexClass
- ApexComponent
- ApexLog
- ApexPage
- ApexPageInfo
- ApexTestQueueItem
- ApexTestResult
- ApexTrigger
- AppDefinition
- AppMenuItem
- AsyncApexJob
- AuraDefinitionBundleInfo
- AuraDefinitionInfo
- AuthSession
- DataType
- EmailTemplate
- EntityDefinition
- EventBusSubscriber
- FieldDefinition
- FlowInterview
- FormulaFunction
- FormulaFunctionAllowedType
- FormulaFunctionCategory
- LoginIp
- NavigationLinkSet
- OpportunityPartner
- ProcessInstanceWorkitem
- Profile
- Publisher
- RecentlyViewed
- SetupEntityAccess
- TabDefinition
- TagDefinition
- UserSetupEntityAccess

## Object Excluded from Export to SQL Endpoints

The following object is skipped when exporting to SQL Endpoints:

- PlatformEventUsageMetric

## Excluded sObject Suffixes

Feed, Tag, Share and History are excluded from an entire backup export. However, when filtering and selecting specific objects to export they are included in the list of objects that can be exported.