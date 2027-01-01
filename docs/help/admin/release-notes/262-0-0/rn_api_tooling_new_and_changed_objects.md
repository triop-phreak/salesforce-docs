---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e19c7026d802ea2a358eaddd20300361e149122079bba2f97f551f1360fba069
title: Tooling API New and Changed Objects
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_api_tooling_new_and_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_api_tooling_new_and_changed_objects.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 36f3d81c1ed7110d2cab78289a71d9ecc5ae02c223b9201f091fb565542ad48c
description: Access more metadata through these new and changed Tooling API objects.
products:
  - Cross Cloud
release: "262"
---
# Tooling API New and Changed Objects

Access more metadata through these new and changed Tooling API objects.

## Customization

BEHAVIOR CHANGE: The DoesIncludeBosses field on the existing Group object is available for queues

Use the DoesIncludeBosses field to indicate whether records shared with users in the queue are also shared with users higher in the role hierarchy.

## Data 360

Group ActivationPlatform output files by user

Use the `PER_USER` value in the OutputGrouping field on the existing ActivationPlatform object. Available in API version 66.0 and later.

Classify data sources with more values in DataStreamDefinition object

Use the `Ad_Audience_Insights`, `Auxiliary`, `Clean_Room`, `Deletion_Records`, and `Problem_Records` values in the existing `DataStreamDefinition` field type. Available in API version 67.0 and later.

## Development

Create a non-preview sandbox during the transition from one Salesforce major release to another

Use the IsNonPreview field on the existing SandboxInfo object.

Query test results by test category, test class, or namespace

Use the TestCategory, TestName, TestNamespace fields on the existing ApexTestResult object. Introduced in API version 65.0, these fields have been added to the Tooling API Reference Guide.