---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6a127d6df6f115d756db96147896893a2234ca8eeb33370edc047b8c0be0bbaa
title: IT Asset Request Use Case for Unified Catalog
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/uc_use_case.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.uc_use_case.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c03fc589d06c3eed39f4311d21d96da2fc35c9cefa81e43d829ee6332f10f222
description: See how Ursa Major Solar uses Unified Catalog to provide a consistent process for requesting and fulfilling laptops.
products:
  - Industry Solutions
  - Cross Cloud
release: "264"
---
# IT Asset Request Use Case for Unified Catalog

See how Ursa Major Solar uses Unified Catalog to provide a consistent process for requesting and fulfilling laptops.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.uc_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the required permissions for Unified Catalog and learn how to assign them based on user roles.">Unified Catalog Editions and Permissions.</a></td></tr></tbody></table>

Ursa Major Solar has a growing workforce with diverse IT needs. Employees use multiple channels, such as email and the help desk, to request laptops. These inconsistent processes make it difficult for the IT team to collect complete request information, route work, track progress, and meet fulfillment targets.

Unified Catalog gives employees one place to submit laptop requests. Ursa Major Solar uses a service process with the **Case** process type to collect request details, create a case, and initiate fulfillment. Ursa Major Solar can adapt the intake form, routing, fulfillment activities, and case statuses to its IT policies.

## Laptop Request Intake

A service designer creates and activates a service process for laptop requests. The designer adds the laptop products that employees can select and generates or attaches an Omniscript or **Screen Flow** as the intake form.

Employees access the service process from the Unified Catalog app or a configured portal. The intake form collects the information that Ursa Major Solar needs to fulfill a request, such as the selected laptop, start date, and delivery location.

Ursa Major Solar can use eligibility rules to control who can view and submit the service process. For example, eligibility can depend on requestor attributes such as department or location.

## Case Creation and Routing

When an employee submits the intake form, the service process creates a case with the submitted request information. The case provides the fulfillment team with a central place to track and manage the request.

Ursa Major Solar can use a fulfillment flow to retrieve the request details and route the case to the appropriate fulfillment team. The assigned service rep uses the case to monitor progress and communicate request updates.

## Laptop Fulfillment

Ursa Major Solar uses its fulfillment process to coordinate the work required to provide the laptop. For a simple process, Ursa Major Solar can use a record-triggered flow. For work that involves multiple stages, users, or departments, Ursa Major Solar can use a record-triggered orchestration flow.

An action plan can create a set of fulfillment tasks. For a laptop request, these tasks can include verifying inventory, configuring the hardware, and scheduling delivery. The fulfillment team tracks this work on the case and updates the case status as the request progresses.

## Progress Monitoring and Completion

Case management capabilities help the service team track the request through fulfillment. Ursa Major Solar can use its configured case statuses to communicate progress and identify completed requests.

After the fulfillment team completes the required work, the service rep closes the case. Ursa Major Solar can use a configured flow and Salesforce Surveys to collect feedback after fulfillment.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-unified_catalog-264-0-0-production-enus/97738293-4cdf-4a91-bbf7-2f78a7a4b015/images/icon_example.png)

Example

Sita Nagappan, a software developer at Ursa Major Solar, needs a laptop. Sita opens the laptop request service process in Unified Catalog, selects a laptop, and completes the intake form with a start date and delivery location.

When Sita submits the form, the service process creates a case with the request details. Ursa Major Solar’s configured fulfillment flow routes the case to the appropriate team.

The fulfillment process creates tasks to verify inventory, configure the laptop, and schedule delivery. The fulfillment team uses the case to track the work and update the request status. Sita can track updates to the request.

After the team fulfills Sita’s request, the service rep closes the case. If Ursa Major Solar has configured a feedback survey, Sita receives an invitation to provide feedback.