---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 972e06deb66786ed1eedf523351b45c072688d019035d6f9aa60a1d3ea0c6cde
title: Set Up Customer Engagement with Salesforce Go Solution
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_customer_engagement_setup_salesforce_go_solution.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_setup_salesforce_go_solution.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bd674099fc164ec9c7ccb46379ba10fbb0ca1342ef77d2234e55f5a1ce4bb973
description: Salesforce Go provides a seamless, automated configuration process to accelerate your Customer Engagement setup. Instead of navigating through disparate manual steps, you can install the metadata, enable core features, and deploy sample data from a single interface.
products:
  - Life Sciences
release: "264"
---
# Set Up Customer Engagement with Salesforce Go Solution

Salesforce Go provides a seamless, automated configuration process to accelerate your Customer Engagement setup. Instead of navigating through disparate manual steps, you can install the metadata, enable core features, and deploy sample data from a single interface.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Prerequisite

Before you set up Customer Engagement using Salesforce Go, [install the Customer Engagement managed package](https://help.salesforce.com/s/articleView?id=ind.lsc_customer_engagement_install_managed_package.htm&type=5&language=en_US).

On the Life Sciences Cloud Customer Engagement Setup page, you can choose between setup options that are tailored to your organizational needs. Regardless of the path you choose, the setup bundles automate the heavy lifting of your Customer Engagement setup.

- Standard Installation: A one-click process that installs everything required to get started, including metadata, configurations, profiles, page layouts, and sample data.
- Custom Installation: Provides the flexibility to preserve existing configurations or install components specific to your organizational needs. You can choose between the Core Configuration and Enhanced Experience optional bundles. The Custom Profile bundle is mandatory.
    - Custom Profile Bundle: Deploys the LSC Custom Profile that defines the baseline permissions for API access, and reporting.
    - Core Configuration Bundle: Installs the core metadata, system configurations, and sample profiles. Ideal for users starting with a clean slate but wanting to handle layouts manually.
    - Enhanced Experience Bundle: Installs FlexiPages, page layouts, and lightweight sample data for immediate visualization.

## Core Configuration Bundle Specifications

This bundle installs the building blocks of Customer Engagement, focusing on administrative and system-level settings.

- Core Metadata for System Administrator: Configures the settings related to these features: Activity Plan, Provider Affiliation, Best Time, External Search, Insights, Inventory Management, Key Account Management, Next Best Customer, Consent, Planner, Search Before Create, Licenses, Territory Management, Territory User Downtime, and Video Call.
- Business Operations Data: Deploys the configuration data stored in objects that control application-wide behavior for provider visit settings, account dynamic list configuration, account filter config, account list actions, account search preferences, presentation settings, email settings, sample inventory management profile settings, external search settings, and sample limit settings.
- Foundation Profile: Includes the LSC Custom Profile, which defines the baseline permissions for API access and reporting.
- Offline Framework: Automates the deployment of object metadata cache configurations, ensuring the features are prepared for offline data synchronization.

## Enhanced Experience Bundle Specifications

This bundle deploys the front-end interface and the records necessary to demonstrate the application's functional workflows. It combines comprehensive metadata with seed data to provide a fully realized environment.

- Lightning Interface: Installs a comprehensive set of FlexiPages, page layouts, and action overrides, including specialized layouts for healthcare professionals (HCP), healthcare organizations (HCO), and contact point addresses.
- Object Configuration: Deploys objects with compact layouts, field sets, and record types, along with standard value sets for picklist fields, to ensure data consistency.
- Access & Permissions: Includes profiles pre-configured with field permissions, layout assignments, record type visibilities, and tab visibilities.
- Pre-Configured Home Page: Activates the Home Page LSC Default, featuring integrated widgets for Announcements, Next Best Customer recommendations, and Activity Plan tracking.
- Functional Seed Data: Populates the environment with a representative dataset, including sample HCP Accounts, Visit records, Account Plans, and Medical Inquiries.

## Visualize Success with Sample Data

During setup, you are prompted to include sample data, which populates your org with realistic records to help your teams explore the Customer Engagement capabilities immediately after installation.

- HCP Accounts: Includes a pre-configured HCP account linked to products and territories.
- Engagement Tools: Pre-populated visits and calendar entries.
- KAM Objectives: sample account plans and objectives for key account managers.
- Medical Inquiries: A mix of open and resolved inquiries to demonstrate the workflow.

## Post-Setup Tasks

After completing either the standard installation or Enhanced Experience bundle of the custom installation, perform these tasks to ensure that the core Customer Engagement features are ready for testing.

- Activate the LSC Territory Model territory model. For instructions, see [Activate a Territory Model](https://help.salesforce.com/s/articleView?id=sales.tm2_activate_territory_model.htm&type=5&language=en_US).
- Assign the System Administrator to the TM - SPC - San Francisco North 20D02T11 territory. For instructions, see [Assign Users to Territories](https://help.salesforce.com/s/articleView?id=sales.tm2_assign_users_to_territories.htm&type=5&language=en_US).
- Share the required data with territories.
    - [Run Medical Inquiry Sharing Job](https://help.salesforce.com/s/articleView?id=ind.lsc_medical_inquiries_batch_jobs.htm&type=5&language=en_US).
    - [Run Visit Share Management Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_run_visit_share_management_jobs.htm&type=5&language=en_US).
    - [Product Alignment Jobs](https://help.salesforce.com/s/articleView?id=ind.lsc_product_management_product_territory_alignments_bulk.htm&type=5&language=en_US)
- Ensure that the active territory in Territory Switcher is TM - SPC - San Francisco North 20D02T11.
- Add the All Account Plans list view to the Account Plans tab.