---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1be6bd71b51d69b0546d0c2e57c8dc2d1a9d86d9c9cc5ea4879a552da21c3cff
title: Learn About Work Plans in Field Service
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/fs_work_plans_intro.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.fs_work_plans_intro.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b3e1e2f9c04557386120fd3b61978badcea0781d32dada9bf3144b9f2a260b45
description: Keep Field Service workers on track with guided steps for completing their work.
products:
  - Field Service
release: "264"
---
# Learn About Work Plans in Field Service

Keep Field Service workers on track with guided steps for completing their work.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The Field Service core features, managed package, and mobile app are available in <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

Work plans are a set of prescribed steps that guide front-line and back-office workers on how to complete a work order. By following steps in work plans, field service teams can complete assignments quickly, consistently, and with less guesswork.

Work plans appear on a work order or work order line item. Each plan shows an ordered list of work steps. A work step can be a simple instruction such as “Put on your safety goggles.” Or it can be a quick action or a field service mobile flow that guides workers through a procedure.

To make work steps and work plans easier to manage, they’re created from templates. Templates help reuse plans and common steps across these plans. For example, service managers can reuse a work plan template for safety checks and add steps for work in an earthquake zone.

![Work plan template example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_work_plan_template_example.png)

Automate how work plans are assigned to work orders or work order line items using work plan selection rules. Service managers configure rules that add plans based on fields such as work type, asset, location, and service contract. A selection rule generates a point-in-time copy of a work plan and its steps from the templates, and it adds them to work orders or work order line items.

For example, for break-fix procedures, define work step templates and work plan templates for different assets. The selection rules map required work plans to asset types. When the service manager creates a work order or work order line item for an asset, the rules add instances of the right plans and steps.

Front-line and back-office workers view work plans on the work order or work order line item. As they complete steps, quick actions and flows guide them through the work.

![Work Plans Lightning Web Component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_field_service-264-0-0-production-enus/cd2d1eef-025a-4b27-81e1-f1ff79e476c5/support_field_service/images/fs_work_plans_lightning_web_component.png)

Creating, maintaining, and using work plans is a team effort.

- Service managers, operations managers, or dispatchers typically build and maintain work plans. They define templates for work steps and work plans, and they create work plan selection rules.
- Salesforce Admins assign the right permissions for users to use and manage work plans. Also, if there’s a work step that uses a field service mobile flow, the admin usually creates it.
- Front-line and back-office workers are the consumers of work plans. They’re often a great resource to help admins build and refine work step and work plan templates.

Here’s a summary of objects related to work plans.

- Work Step Template: A reusable pattern that describes a task. It can include a quick action or a field service mobile flow.
- Work Plan Template: A reusable pattern that describes an ordered list of steps.
- Work Plan Template Entry: A step, in the form of a work step template, that’s added to a work plan template.
- Work Plan Selection Rule: The logic that selects which work plan templates and steps to associate with a work order or work order line item.
- Work Plan: A checklist that’s displayed on a work order or work order line item.
- Work Step: A task on a checklist that the worker can complete.