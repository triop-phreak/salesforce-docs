---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4adc1d99074e3a44a37df1025b28804c066264f96ec900702cd847b0d443861
title: Accounts in Communications, Media and Energy
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_data_models_t_accounts_667065.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_data_models_t_accounts_667065.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e31e783c53250a18c8f422834547f177b17dbf3549632f8f9cb6ef4a299b121
description: The Communications managed package includes the following account record types to enhance your company's view of your customers.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Accounts in Communications, Media and Energy

The Communications managed package includes the following account record types to enhance your company's view of your customers.

- **Consumer** accounts are typically simple subscriber accounts. Usually, there aren't any levels below a Consumer Account, although it is permissible for situations such as a customer having two residences.
- **Business** accounts are typically parent accounts or root business accounts. Usually, you use a business account for small or medium business customers, or in a hierarchy for more complex, enterprise B2B situations. In B2B situations, child Accounts are typically a combination of service and billing accounts.
- **Billing** accounts typically represent the billing relationships for a set of B2B services, defining the responsible party or an account construct the parent business prefers.
- **Service** accounts typically represent the service relationships for a set of B2B services, defining the physical location and associated relationships where you deliver services under the parent business account.
    
    A service account does not have billing assets, which include what the customer pays for. Service assets indicate where the customer is paying for the billing assets.
- **Billing aggregator** accounts typically represent a node in the billing hierarchy that completes billing aggregation, but to which services are not directly billed. Use billing aggregator accounts to summarize the total billed amount of the child billing accounts below.
- **Service aggregator** accounts typically represent a node within a service hierarchy that completes service and usage aggregation, but services are not directly delivered. Use service aggregator accounts to summarize the total service usage of the child service accounts below them.

You can create new account record types and define hierarchies as needed. Record types determine account layouts and context. You can define the requirements using any of the many data and record access tools available in Salesforce.

Salesforce recommends creating account hierarchies where a business or a consumer account is the ultimate parent in the hierarchy. Billing aggregator and Service aggregator accounts can be the parent accounts of billing and service accounts. Click the parent account field on a billing or service account record to select the billing or service aggregator account.

During the CPQ process, billing and service accounts indicate where the service is billed and where the service is physically delivered. In B2C cases, you can specify the consumer account for both service and billing, because a consumer typically receives billing and service at the same location. In B2B cases, you can specify the business account for both service and billing to support small or medium business cases, where the business receives billing at service at the same location. B2B and B2C cases can evolve to more complex scenarios, where parent consumer and business accounts are defined with hierarchies to separate and differentiate billing and service information that the customer and service provider requires.

## Contact Preferences

The Contact Preferences section displays the preferred contact method for the account:

![Contact Preferences](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_account_contactpreferences.png)

## Directory Listing

The Directory Listing section shows if the information for this account is listed in a directory.

![Directory Listing](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_account_directorylisting.png)

## Loyalty

The Loyalty section displays attributes associated with the loyalty of the account. Client Lifetime Value is a dollar amount representing the value of the account to the company. The churn rating is a predictive model score indicating the likelihood of the subscriber to switch to a new provider.

![Loyalty](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/comms_media_energy_managed/images/salesforce_account_loyalty.png)

## Relationship Graph

When selling to complex enterprise accounts, it's critical to understand how purchase decisions are influenced and made. The Relationships Between Objects is a visual representation of these connections.