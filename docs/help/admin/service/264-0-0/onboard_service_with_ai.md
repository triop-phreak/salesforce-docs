---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 79a90c27d53e039f181c552b2d51828b68df76a63a7b3f5a1b549e5fd0b583af
title: Onboard Service with AI (Beta)
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/onboard_service_with_ai.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.onboard_service_with_ai.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 96a5b390243a0d26f109c80a6e9b9e43a0955645b9f3121d11788ccf188878df
description: Configure supported Service features with a conversational AI assistant that helps you gather requirements, create a setup plan, and validate your configuration.
products:
  - Service Cloud
release: "264"
---
# Onboard Service with AI (Beta)

Configure supported Service features with a conversational AI assistant that helps you gather requirements, create a setup plan, and validate your configuration.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience. <a href="https://help.salesforce.com/s/articleView?id=service.service_editions_reference.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support features in Service Cloud.">View supported editions</a>.</td></tr></tbody></table>

## User Permissions Needed

 
| To | You Need |
| --- | --- |
| Set up Service with AI in Claude Cowork | Customize Application AND permission to authorize third-party integrations |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/images/icon_note.png)

Note Service Onboarding with AI is a pilot or beta service that is subject to the Beta Services Terms at [Agreements - Salesforce.com](https://www.salesforce.com/company/legal/) or a written Unified Pilot Agreement if executed by Customer, and applicable terms in the [Product Terms Directory](https://ptd.salesforce.com/). Use of this pilot or beta service is at the Customer's sole discretion.

Instead of configuring Service Cloud across multiple Setup pages, describe your support requirements to an AI assistant in Claude Cowork. The assistant translates your requirements into a setup plan, builds the Salesforce metadata, and validates the configuration.

## Onboarding Stages

The onboarding experience has four stages:

- Discover - Answer targeted questions or choose the areas to set up, such as your industry, intake channels, routing logic, operating hours, and service-level agreement thresholds (if available in your org).
- Plan - Inspect the generated setup plan, available in business-requirements and technical Salesforce configuration views, before the assistant applies changes.
- Setup - Respond to feature-specific prompts as the assistant creates queues, assignment rules, auto-response templates, and field permissions.
- Validate - Run an automated validation to confirm that your new configurations work as expected, and review the remaining manual tasks.

## Example

A retail bank that supports Everyday Banking, Loans and Mortgages, and Wealth Management wants to automate email and web case intake. A Salesforce admin starts a guided setup session and provides routing keywords for each department and a fallback General Support queue. The admin also specifies weekday support hours from 9:00 AM to 6:00 PM and defines custom first-response and resolution SLAs. After the admin approves the proposed plan, the assistant configures the org and validates the setup.

- **[Limitations and Considerations](https://help.salesforce.com/s/articleView?id=service.reference_service_onboarding_limitations.htm&release=264.0.0&type=5)**  
    Before you start using Service Onboarding with AI, review its limitations.
- **[Set Up Service Cloud with Claude Cowork](https://help.salesforce.com/s/articleView?id=service.task_service_onboarding_claude_cowork.htm&release=264.0.0&type=5)**  
    Turn on Service Onboarding with AI, open Claude Cowork, and select a setup mode to start onboarding.