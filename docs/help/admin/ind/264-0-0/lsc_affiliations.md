---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 731527b5b062197fe849b0b2606330149442d925f27026ff76231b2fd7e49760
title: Affiliations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_affiliations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5808b09c589a13da97378e2b091cec35644b0295bdcc05ca980ddb6c98b7c989
description: Use Affiliations to understand and map the connections between Healthcare Professionals (HCPs) and Healthcare Organizations (HCOs). Mapping these relationships in the healthcare ecosystem provides insights that help you target your engagement and improve outcomes.
products:
  - Life Sciences
release: "264"
---
# Affiliations

Use Affiliations to understand and map the connections between Healthcare Professionals (HCPs) and Healthcare Organizations (HCOs). Mapping these relationships in the healthcare ecosystem provides insights that help you target your engagement and improve outcomes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

Hard affiliations connect a person or a department to a specific location or organization, like an HCP who is affiliated with a hospital. Soft affiliations are based on influence rather than a physical location, such as HCPs who significantly influence other doctors through their research or network.

You can choose from multiple dynamic views accessible from the Affiliations tab on an account record page: List View, Hierarchy View, and Network View.

To identify crucial insights, tailor the relationship visualization by using the advanced filtering and search capabilities.

- **[Views for Managing Affiliations](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_view_for_managing_affiliations.htm&release=264.0.0&type=5)**  
    Life Sciences Cloud provides distinct views for affiliations, each designed to help you visualize account relationships for different purposes. The Table View presents data in a structured list. The Hierarchy View shows relationships in an org-chart format for mobile users. The Network View visualizes connections as a graph. Understanding each view helps you select the one that best fits your workflow.
- **[Territory Alignment for Affiliated Accounts](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_territory_alignment_for_affiliated_accouts.htm&release=264.0.0&type=5)**  
    A user's territory determines which accounts they can view and manage. With territory alignment for affiliations, users can manually align an affiliated account from outside their territory to their current one.
- **[Create Field Sets and Custom Fields for Affiliation Settings](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_create_fields_and_field_sets.htm&release=264.0.0&type=5)**  
    Create the necessary field sets and custom fields on affiliation objects that are required to configure affiliation settings in the Admin Console.
- **[Considerations for Primary Affiliations](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_considerations_primary.htm&release=264.0.0&type=5)**  
    Review how the primary flag behaves across an account's affiliations and how primary affiliation changes interact with Data Change Requests.
- **[Field-Level Security for Affiliations](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_field_level_security.htm&release=264.0.0&type=5)**  
    To manage affiliations, users need access to certain fields that aren’t available to them by default.
- **[Picklist Values Customization for Affiliations](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_customize_picklist_values.htm&release=264.0.0&type=5)**  
    To make it easier for your sales rep to select the appropriate options, customize the picklist values for fields in the Provider Affiliation object.
- **[Customize How Affiliations Are Displayed](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_customize_how_affiliations_are_displayed.htm&release=264.0.0&type=5)**  
    Customize the appearance and behavior of account affiliations in the list, network, and hierarchy views by configuring Affiliation settings. Use these settings to also manage data relationships, enforce data validation rules, and streamline address management.
- **[Map Direct and Reverse Affiliation Roles](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_map_direct_and_reverse_roles.htm&release=264.0.0&type=5)**  
    Simplify relationship management by automatically creating a reverse role for every direct role you define. For instance, when you map a healthcare professional (HCP) as an employee of a healthcare organization (HCO), Life Sciences Cloud automatically creates the reverse relationship, designating the HCO as the HCP's Employer. This automation eliminates manual inverse entries and ensures consistent, efficient relationship management.
- **[Streamline Address Management](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_workplace_address_dependency.htm&release=264.0.0&type=5)**  
    Keep practitioner addresses up-to-date by automatically adding the primary address from their affiliated organization whenever a hard affiliation is created. This makes sure that the practitioner's workplace address is always listed, without manual updates.
- **[Affiliated Account Summary](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_affiliated_account_summary.htm&release=264.0.0&type=5)**  
    The Affiliated Account Summary modal provides a customizable view that surfaces essential information about affiliated accounts. Users get immediate access to key details without having to navigate away from their current screen. The feature also includes a quick action button to help users create a visit directly from the summary.
- **[Manage Affiliation Alignment Rules](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_manage_affiliation_rules.htm&release=264.0.0&type=5)**  
    Define affiliation alignment rules to automatically align affiliated accounts to specific territories. Create rules based on criteria such as account type, affiliation role, and specialty to ensure accounts are assigned correctly.
- **[Batch Jobs for Affiliations](https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_batch_jobs.htm&release=264.0.0&type=5)**  
    Affiliation batch jobs efficiently process large volumes of records at once by bypassing the governor limits faced by trigger handlers. These batch jobs automate tasks such as setting affiliation types, creating reciprocal affiliations, and establishing primary affiliations between accounts and parent organizations.