---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: b1cdc7e900b56fd934ee765069a08495726f01962b05b7344f0a0e118469b15f
title: Invocable Actions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/eu-developer-guide/guides/energy-utilities-dev/invocable-actions/resources-actions-invocable.md
canonical_url: https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/resources-actions-invocable.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: c8d416bc4045d5c9fb9ffe56a4f375c2910db8c56cd925bd5d0e5222300c8f96
products:
  - Energy and Utilities
---

# Invocable Actions

Represents standard and custom invocable actions. Use actions to add more functionality to your applications. Choose from standard actions, such as posting to Chatter or sending email, or create actions based on your company’s needs.

-   **[Calculate Recipient Prices Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-calculate-recipient-prices.md)**  


    Calculate the price for each recipient in a bundle quote line item linked to a quote recipient group and enqueue an asynchronous pricing job.

-   **[Compute Clean Energy Application Benefits Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-compute-clean-energy-appln-ben.md)**  


    Calculate rebate amounts and benefits for a clean energy program application based on program rules, product specifications, and eligibility criteria.

-   **[Create Billing Account in Billing System Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-create-billing-account-in-billing-system.md)**  


    Create a new billing account in an external billing system and update the Salesforce record with the external reference identifier.

-   **[Create Contact in Billing System Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-create-contact-in-billing-system.md)**  


    Create a contact/customer record in an external billing system and return the external customer ID.

-   **[Create Contracts in Billing System Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-create-contracts-in-billing-system.md)**  


    Create contracts in an external billing system for multiple energy service agreements in a single batch operation.

-   **[Create Customer Account Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-create-customer-account.md)**  


    Create a customer account for tariff comparison enrollment as a Person Account or a Business Account with a Contact, based on org settings.

-   **[Create Energy Agreement from Quote Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-create-energy-agreement-from-quote.md)**  


    Validate an accepted quote and queue a job to create an energy service agreement and related items for the quote's recipients and service points.

-   **[Get Bill Details Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-get-bill-details.md)**  


    Retrieve detailed line item information for a specific bill from an external billing system.

-   **[Get Bills of Billing Account Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-get-bills-of-billing-account.md)**  


    Retrieve bills for a billing account from an external billing system, with optional date range or count filtering.

-   **[Get Energy Products Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-get-energy-products.md)**  


    Retrieve a list of products and pricing details from the Energy and Utilities product catalog that match the specified filter criteria.

-   **[Get External Prices Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-get-external-prices.md)**  


    Retrieve the real-time pricing breakdown from an external pricing service for a specific quote line item and its recipients.

-   **[Get Fully Priced Products Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-get-fully-priced-products.md)**  


    Retrieve fully priced offerings and product hierarchy configurations inside a comparison flow.

-   **[Get Meter Readings from Billing System Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-get-meter-readings-from-billing-system.md)**  


    Retrieve historical meter readings for a service point from an external billing system for analysis and billing verification.

-   **[Get Monthly Utility Consumption Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-get-monthly-utility-consumption.md)**  


    Query Customer Data Platform calculated insights to retrieve monthly utility consumption data for trend analysis and recommendations.

-   **[Get Tariff Configurations Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-get-tariff-configurations.md)**  


    Retrieve tariff configurations, including details, attributes, and related metadata, for tariff comparison based on catalog code, category code, and service type.

-   **[Resolve Known Customer Account Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-resolve-known-customer-account.md)**  


    Resolve contact details for a known customer account. For Person Accounts, returns the email address, phone number, full name, and person contact ID from the account record.

-   **[Send Multi-Channel Notification Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-send-multi-channel-notification.md)**  


    Send notifications through multiple channels, including in-app notifications and Slack, to specified recipients with customizable content.

-   **[Start Service Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-start-service.md)**  


    Initiate utility service by creating energy service agreements in an external billing system for specified service points and products.

-   **[Submit Meter Reads Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-submit-meter-reads.md)**  


    Submit customer-provided or field-collected meter readings to an external billing system for billing calculation.

-   **[Update Billing Account in Billing System Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-update-billing-account-in-billing-system.md)**  


    Update an existing billing account in an external billing system with current field values from Salesforce.

-   **[Update Contract in Billing System Action](https://developer.salesforce.com/docs/industries/eu-developer-guide/guide/actions-obj-update-contract-in-billing-system.md)**  


    Update contract status, end date, or status reason in an external billing system for service change or termination scenarios.


