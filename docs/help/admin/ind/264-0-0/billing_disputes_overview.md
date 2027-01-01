---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5b6603626625361a3ebd47f273d8e11d8d9ec62e242aaf94236de07db396db1d
title: Disputes in Revenue Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/billing_disputes_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.billing_disputes_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c15e542053c1c1a8bd1de01ff8f828b7d47372453020a1ca415b6ef42aa19a05
description: Fragmented billing dispute processes often lead to payment delays and poor customer experience. By using the DisputeMmanagement feature, you can streamline the intake and resolution process for common billing requests and disputes. Install prebuilt service process templates by using Unified Catalog. Your billing specialists and customer service representatives can initiate cases directly from the Account record page, and quickly capture, validate, and resolve common inquiries, all from a single catalog. Billing portal users can raise service requests through the self-service Billing portal.
products:
  - Revenue Cloud
release: "264"
---
# Disputes in Revenue Cloud

Fragmented billing dispute processes often lead to payment delays and poor customer experience. By using the DisputeMmanagement feature, you can streamline the intake and resolution process for common billing requests and disputes. Install prebuilt service process templates by using Unified Catalog. Your billing specialists and customer service representatives can initiate cases directly from the Account record page, and quickly capture, validate, and resolve common inquiries, all from a single catalog. Billing portal users can raise service requests through the self-service Billing portal.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5">the Revenue Cloud Billing license</a>. Contact your Salesforce account executive for more information.</td></tr></tbody></table>

## Key Features

Billing Dispute Management centralizes billing inquiries into one automated system and reduces the time to resolve common billing inquiries and disputes.

- Unified dispute management platform: Centralize all billing inquiries, service requests, and disputes in a single system and get real-time visibility and tracking for both customers and internal teams.
- Automated resolution capabilities: Use out-of-the-box service process templates in Unified Catalog. Enable automated resolution actions for issuing credit memos, suspending billing, extending due date, and updating contact details.
- Self-service customer experience: Enable your customers to use the Billing service catalog to raise billing requests or dispute invoice charges. Help customers track the progress of their inquiries or disputes, and receive automated status updates via email.
- Integrated case management: Enable your billing specialists and customer service reps to verify, edit, and resolve billing case details by using the Resolve Case quick action that triggers automated workflows.
- Assisted case creation: Streamline the end-to-end workflow for dispute management for internal users such as billing specialists and customer service representatives in your Salesforce org. Enable your service reps to initiate and complete service requests directly on behalf of your customers. They can use the same service process templates available to community users on the Self-Service Billing portal.
- Case notifications: Get notification alerts when a new billing case is created for any service process request, so your service reps are notified immediately of any new billing inquiries or disputes.
- Recent billing cases and case metrics: Review the recent list of billing cases for the account. Your service reps can use this history of cases for the account to identify patterns and make informed decisions. They can also [view metrics for open billing cases](https://help.salesforce.com/s/articleView?id=ind.billing_operations_console.htm&release=264.0.0&type=5) and disputes on the Billing Operations Console homepage.

## Billing Dispute Management Workflow

The dispute management feature provides an end-to-end process for handling billing inquiries and disputes through three interconnected workflows. From initial setup to final resolution, these workflows help you streamline dispute handling, reduce manual intervention, and provide transparent self-service capabilities for your customers. The dispute management lifecycle consists of three phases.

- Initial setup: [Set up dispute management feature](https://help.salesforce.com/s/articleView?id=ind.billing_dispute_management_enable.htm&release=264.0.0&type=5 "Track and resolve billing inquiries, service requests, and invoice-related disputes by using Billing Dispute Management.") to assign permissions, object and field accesses, add community users, configure the self-service Billing portal, and install the service process templates. This one-time setup establishes the foundation for automated capture and processing of service requests raised by your community users.
- Service request submission: The billing portal or community users [initiate billing inquiries or raise invoice-related disputes](https://help.salesforce.com/s/articleView?id=ind.billing_self_service_portal_raise_service_requests.htm&release=264.0.0&type=5 "The self-service Billing portal serves as the customer-facing gateway that transforms manual, phone-based dispute processes into a streamlined, transparent self-service experience. The Help Center tab provides a catalog of available billing service processes. The Cases tab shows all cases and their statuses for the customer account.") by using the self-service portal. For every service request that’s submitted, billing automatically creates a case or dispute record that your billing specialist or customer service representative can review and resolve. Starting Summer ‘26, your service reps can also submit service requests and raise cases on behalf of the customer, directly using the Billing app.
- Service request resolution: Your customer service representatives and billing specialists [resolve the service requests directly from the case records](https://help.salesforce.com/s/articleView?id=ind.billing_dispute_management_resolve_service_requests.htm&release=264.0.0&type=5 "When customers or service reps raise billing service requests or inquiries , Billing creates corresponding cases that are resolved by using the automated resolution actions. For specific service requests such as suspending billing, extending invoice due date, updating billing contact details, or correcting invoice charges, Billing automatically initiates the appropriate resolution associated with the service request. However, for any other billing inquiries that don’t have automated resolution, resolve the cases manually based on the business need and requirements."). Depending on the type of service process request, Billing automatically runs the appropriate billing resolution whether it’s extending the invoice due date, updating the billing contact, suspending billing, or issuing credit memos.

## Service Process Templates

The dispute management setup installs Unified Catalog templates for common billing inquiry and dispute scenarios. Each template corresponds to a type of service process request. The template includes an Omniscript intake form, an email template to notify the customer upon successful case submission, and a predefined Resolve Case action on the case record. For example, when you install the Suspend Billing template, a service process with the same name is created, that you can then add to a catalog in Unified Catalog.

- Suspend billing: Temporarily pause or resume billing for services or subscriptions.
- Update bill-to-contact on invoice: Change billing contact for specific invoices with an optional default setting.
- Extend invoice due date: Extend the due date on a selected invoice.
- Incorrect invoice charge: Report and correct incorrect charges on invoice or invoice lines.
- Other billing inquiries: Raise any general billing inquiries or disputes that don’t have predefined service process templates.

## Help Center and Cases Tabs on the Self-Service Billing Portal

The self-service billing portal is a dedicated portal that helps your customers log billing inquiries and disputes. They can use the Help Center and Cases tabs to raise case requests and track case status.

- Help Center tab: This tab shows the billing service catalog with available service processes to raise requests. Your community users can navigate this tab to identify and run the service processes they need. The tab shows available service requests for suspending billing, updating bill-to contact, extending invoice due date, raising invoice charge disputes, and other billing inquiries.
- Cases tab: Helps your community users monitor their case details, updates, and resolution information. Your customers can also track all active and historical billing inquiries.

Learn how to set up dispute management, raise service requests, and resolve billing cases.

- **[Set Up Billing Dispute Management](https://help.salesforce.com/s/articleView?id=ind.billing_dispute_management_enable.htm&release=264.0.0&type=5)**  
    Track and resolve billing inquiries, service requests, and invoice-related disputes by using Billing Dispute Management.
- **[Raise Service Requests on Behalf of the Customer](https://help.salesforce.com/s/articleView?id=ind.billing_dispute_management_assisted_case_creation.htm&release=264.0.0&type=5)**  
    Initiate billing disputes or inquiries on behalf of your customer directly from the Billing app.
- **[Resolve Billing Service Requests](https://help.salesforce.com/s/articleView?id=ind.billing_dispute_management_resolve_service_requests.htm&release=264.0.0&type=5)**  
    When customers or service reps raise billing service requests or inquiries , Billing creates corresponding cases that are resolved by using the automated resolution actions. For specific service requests such as suspending billing, extending invoice due date, updating billing contact details, or correcting invoice charges, Billing automatically initiates the appropriate resolution associated with the service request. However, for any other billing inquiries that don’t have automated resolution, resolve the cases manually based on the business need and requirements.