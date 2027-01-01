---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 01b1bbc424769601d03ca7752cf3fe3addd61189b081c12ba45884b2859e2bc8
title: Set Up a Due Diligence Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_set_up_due_diligence.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_set_up_due_diligence.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97420c6614d049f64cae04bb3612adc4e6ced35598590f9d9c75e7857a330ad0
description: Help grantmakers complete your organization’s due diligence process for grantseeking organizations. Use Action Plans on Accounts to define due diligence steps, related tasks, and documents to collect.
products:
  - Nonprofit
release: "264"
---
# Set Up a Due Diligence Process

Help grantmakers complete your organization’s due diligence process for grantseeking organizations. Use Action Plans on Accounts to define due diligence steps, related tasks, and documents to collect.

Let’s review what makes up an Action Plan.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/images/icon_tip.png)

Tip Action Plans have a variety of other uses. See the [Learn About Action Plans](https://trailhead.salesforce.com/en/content/learn/modules/action-plans-in-financial-services-cloud/learn-about-action-plans) Trailhead for more information.

Before a grantmaker can create Action Plans, you need to set up an _Action Plan Template_. Think of an Action Plan Template as the blueprint for an Action Plan, where you break down and guide your grantmaking staff through a common business process. These common processes can be captured in an Action Plan Template using Tasks and Document Checklist Items.

- _Tasks_ are actionable steps that need to be taken to determine if a grantseeker is eligible for funding. For example, a Task to send an email requesting Form 990s and audited financial documents.
- _Document Checklist Items_, otherwise known as Verification Items, are where grantmakers define what needs to be collected about a grantseeking organization and store it. Grantmakers can track the status of documentation and verify the tax status of United States-based organizations using a Verification Check (if configured) found on the Verification Items tab on an Account record. Verification Checks are only available on Document Checklist Items. For example, when a grantmaker receives requested documentation, they can create a Verification Check from a Document Checklist Item, upload the files, and change the status to Accepted.

When you publish an Action Plan Template, grantmakers can create Action Plans from an Account record using the blueprint you created. When a grantmaker creates an Action Plan from a published Action Plan Template, they see the Tasks and Document Checklist Items you added. If you enable it, grantmakers can also add their own Tasks and Document Checklist Items to an Action Plan.