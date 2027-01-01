---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0d0d33cf3e2e65bacce8b8f9325b01a75db8ebd9b65d261d1b7f799b6789c55
title: New and Changed Objects for Life Sciences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_lsc_new_changed_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_lsc_new_changed_objects.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 368c85416980b02c89c9bafe7996b2f95515db5d10d49023b5a2cb334e2c540b
description: Do more with the new and changed Life Sciences objects.
products:
  - Cross Cloud
release: "262"
---
# New and Changed Objects for Life Sciences

Do more with the new and changed Life Sciences objects.

## Engagement Execution

Conduct remote engagement sessions with Microsoft Teams and understand the remote session’s status

Use the new RemoteChannelServiceProvider, RemoteSessionStatus, and RemoteSessionStatusReason fields on the existing ProviderVisit object.

## Engagement Planning

Track the territories from which field users send emails for accurate reporting and goal measurement in Activity Plans

Use the new SenderTerritoryId field on the existing LifeScienceEmail object.

Represents the reusable configuration required to generate an end-user content asset, such as an audio summary

Use the new Presentation Content Definition.

Represents the AI-generated static asset at run-time, based on a Presentation Content Definition record

Use the new Presentation Content Definition Assignment.

Represents the AI-generated static asset at run-time, based on a Presentation Content Definition record

Use the new Presentation Content.

Represents information about the usage of the content asset, including number of times it has been consumed and the point till which it has been consumed

Use the new Presentation Content Usage Summary.

## Provider Engagement Compliance

Represent the action plan that a compliance cycle is associated with.

Use the new ActionPlan field on the existing Provider Engagement Compliance Cycle object.

Represent additional information about related records, such as the care program with which the assessment task is associated.

Use the new AdditionalRefRecord field on the existing AssessmentTask object.

Indicate the restart behavior for a provider engagement compliance.

Use the new StartOver value in the RestartBehaviorType field on the existing ActionPlanTemplate object.

Indicate the task type for a provider engagement compliance.

Use the new ProviderEngagementComplianceTask value in the TaskType field on the existing AssessmentTask object.

## Life Sciences Cloud Mobile App

Understand the APIs that enable offline synchronization for complex transactions in the Life Sciences Cloud mobile app

Use the new ApiName and ApiType fields on the existing DeviceSyncTransaction object and the new ApiResponse field on the existing DeviceSyncTransactionRecord object.