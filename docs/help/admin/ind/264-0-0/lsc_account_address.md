---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fa07e41652d805e1f8ee7c4c8e0f7793e3707113d1fb4d3aeb144ea6de24f18f
title: Account Address
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_address.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_address.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d6a8b49c46e8b8a64266a00c614ea00e619921e12499418ad5df89c5b60f03fa
description: Account Address helps manage addresses for diverse accounts like healthcare professionals (HCPs) and organizations (HCOs). Accurate address tracking and grouping are important for effective engagement, compliance, logistics, and data integrity. Accounts often have multiple addresses for different purposes (for example billing, shipping). Sales reps use this to tailor outreach, ensuring targeted deliveries and optimized efficiency.
products:
  - Life Sciences
release: "264"
---
# Account Address

Account Address helps manage addresses for diverse accounts like healthcare professionals (HCPs) and organizations (HCOs). Accurate address tracking and grouping are important for effective engagement, compliance, logistics, and data integrity. Accounts often have multiple addresses for different purposes (for example billing, shipping). Sales reps use this to tailor outreach, ensuring targeted deliveries and optimized efficiency.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Primary Address

The Primary Address is the single, main contact point for an account, which is used for all official correspondence and regulatory filings. An HCP's main practice location or an HCO's headquarters is their primary address.

An account can have only one primary address at a time to provide a clear and consistent point of contact. The Primary address is stored on the Contact Point Address object, where users can select the Is Primary checkbox to designate a record as primary. Understanding the Primary Address helps you know the established main point of contact for an account.

## Preferred Address

A preferred address is a specific location that an account designates for particular interactions or communications within a territory. For instance, a healthcare professional (HCP) might prefer product samples sent to their home. Or, a healthcare organization (HCO) might specify a delivery address for certain supplies. With this distinction, life sciences companies can tailor their outreach. It ensures targeted information, product samples, or deliveries reach the most desired location. It also optimizes engagement and operational efficiency. The preferred address is a field on the Provider Account Territory Information object. It stores territory-based account addresses. Only the user within the territory can access the data. This helps keep the data personal to the user in that territory and the healthcare professional (HCP). Sales reps can access an account’s preferred address in the Account Territory Field component on an account dashboard.

- **[Custom Formula Fields for Account Address](https://help.salesforce.com/s/articleView?id=ind.lsc_account_address_create_custom_formula_fields.htm&release=264.0.0&type=5)**  
    Configure how addresses are shown across the Life Sciences Commercial app by creating custom formula fields. Use the custom fields for both Contact Point Addresses and Sample Management Addresses. For example, Sample Management Addresses appear when you create a sample order or sample transfer. You can apply this custom field usage across the entire organization or for individual profiles.
- **[Field-Level Security Configuration for Account Address](https://help.salesforce.com/s/articleView?id=ind.lsc_account_address_configure_field_level_security.htm&release=264.0.0&type=5)**  
    For your users to create and manage account addresses, grant them access to the Parent field on the Contact Point Address object for all relevant profiles.
- **[Configure Addresses for an Account](https://help.salesforce.com/s/articleView?id=ind.lsc_account_address_configure_addresses_for_an_account.htm&release=264.0.0&type=5)**  
    Configure how account addresses appear in the accounts list view by using Admin Console. This configuration defines the display format for Contact Point Addresses and Sample Management Addresses, enhancing their visibility for users in critical areas such as the Ship To field on a Sample Order. Optimized address views aid sales representatives in quickly identifying important account locations for better engagement and streamlined workflows.
- **[Set Up Best Time for Account Address](https://help.salesforce.com/s/articleView?id=ind.lsc_account_address_set_up_best_time.htm&release=264.0.0&type=5)**  
    Customize the Best Time feature to help sales reps identify the optimal times for contacting healthcare providers (HCPs) at their addresses.
- **[Configure Provider Territory Fields Information on Account Pages](https://help.salesforce.com/s/articleView?id=ind.lsc_account_address_configure_provider_territory_fields_on_account_page.htm&release=264.0.0&type=5)**  
    Help sales reps access and manage their assigned provider accounts in the context of the territories that the providers operate in. Customize the provider's account page to show territory-specific information in the account’s dashboard.
- **[Configure Search-Before-Create for Contact Point Addresses](https://help.salesforce.com/s/articleView?id=ind.lsc_account_address_configure_search_before_create_for_contact_point_address.htm&release=264.0.0&type=5)**  
    To help users check for duplicate contact point addresses before creating new business or person accounts, configure Search-Before-Create (SBC) for the Account and Person Account page layouts.
- **[Batch Jobs for Account Address](https://help.salesforce.com/s/articleView?id=ind.lsc_account_address_batch_jobs.htm&release=264.0.0&type=5)**  
    Account Address batch jobs are designed to process large volumes of records and help you overcome the governor limits faced by trigger handlers.