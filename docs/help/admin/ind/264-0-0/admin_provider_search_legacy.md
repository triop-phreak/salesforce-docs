---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e03e2327ba47550580736735783ccf9cc73b5f97bd0cead8800d47bd902789f2
title: Compare Provider Search Features
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_provider_search_legacy.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_provider_search_legacy.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ddd662353c6256c8d6b61ff6c94ebea2d09413c5f6de5c5aeb35938950077906
description: Understand the capabilities of Provider Search and Provider Search with Criteria-Based Search and Filter and decide which features best meet your requirements.
products:
  - Health
release: "264"
---
# Compare Provider Search Features

Understand the capabilities of Provider Search and Provider Search with Criteria-Based Search and Filter and decide which features best meet your requirements.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Provider Search

Starting in Winter ‘23, you can use Provider Search with Data Processing Engine (DPE).

Provider Search with Criteria-Based Search and Filter

Starting in Spring ‘24, you can enable Provider Search with Criteria-Based Search and Filter to design a more flexible and customizable Provider Search experience.

Legacy Provider Search

Provider Search in existing customer orgs with Health Cloud versions before Winter ‘23 is called Legacy Provider Search. If you’re an existing customer who uses Legacy Provider Search, we suggest that you upgrade to Provider Search or Provider Search with Criteria-Based Search and Filter for the best performance and scalability. To upgrade, [enable the new Provider Search](https://help.salesforce.com/s/articleView?id=ind.admin_enable_provider_search.htm&release=264.0.0&type=5 "Give internal users and Experience Cloud site users access to Provider Search. Follow guided setup steps that walk you through setting up facilities and practitioners, configuring Criteria-Based Search and Filter, and enabling optional features.").

## Provider Search and Criteria-Based Search and Filter

Decide which Provider Search features best match your requirements. For example, Provider Search with Criteria-Based Search and Filter gives you the flexibility to configure search result filters and the search result display, but it doesn’t support bed searches. In the same org, you can use Provider Search for some use cases and Provider Search with Criteria-Based Search and Filter for others.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Feature</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Provider Search</strong></td><td class="slds-cell-wrap" style="vertical-align:top;"><strong>Provider Search with Criteria-Based Search and Filter</strong></td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Processing Technology</td><td class="slds-cell-wrap" style="vertical-align:top;">Data Processing Engine</td><td class="slds-cell-wrap" style="vertical-align:top;">Data Processing Engine</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">On-demand data sync in sandbox</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">On-demand data sync in production</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Add custom fields</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td><td class="slds-cell-wrap" style="vertical-align:top;">Yes</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Data Update Frequency</td><td class="slds-cell-wrap" style="vertical-align:top;">Every 24 hours</td><td class="slds-cell-wrap" style="vertical-align:top;">Every 24 hours</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Searchable object</td><td class="slds-cell-wrap" style="vertical-align:top;">CareProviderSearchableField only</td><td class="slds-cell-wrap" style="vertical-align:top;">CareProviderSearchableField recommended</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Experience Cloud site</td><td class="slds-cell-wrap" style="vertical-align:top;">Supported for authenticated and guest users</td><td class="slds-cell-wrap" style="vertical-align:top;">Supported for authenticated and guest users</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Bed search</td><td class="slds-cell-wrap" style="vertical-align:top;">Supported</td><td class="slds-cell-wrap" style="vertical-align:top;">Not supported</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Map view</td><td class="slds-cell-wrap" style="vertical-align:top;">Supported</td><td class="slds-cell-wrap" style="vertical-align:top;">Supported</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Search result filters</td><td class="slds-cell-wrap" style="vertical-align:top;">Not supported</td><td class="slds-cell-wrap" style="vertical-align:top;">Grouping and aggregation or filter fields supported</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Search results display</td><td class="slds-cell-wrap" style="vertical-align:top;">Not configurable</td><td class="slds-cell-wrap" style="vertical-align:top;">List view or card view using Omnistudio Flexcards supported</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Search result sorting</td><td class="slds-cell-wrap" style="vertical-align:top;">Not configurable</td><td class="slds-cell-wrap" style="vertical-align:top;">Configurable for list view</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Advanced search</td><td class="slds-cell-wrap" style="vertical-align:top;">Supported</td><td class="slds-cell-wrap" style="vertical-align:top;">Not supported</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Actions from search results</td><td class="slds-cell-wrap" style="vertical-align:top;">Copy Selected Records, Generate Report, Create Referral</td><td class="slds-cell-wrap" style="vertical-align:top;">Copy Records, Create Report, Create Referral included, other actions configurable</td></tr></tbody></table>

## Legacy Provider Search

Review these important considerations:

- Standard Provider Search Data Sync shows as “Disabled” on the Provider Search Settings page for existing customers.
- Legacy Provider Search remains active for existing customers until Standard Provider Search Data Sync is enabled.
- Legacy Provider Search matches search terms to values in multiple fields. For example, a search for Diabetes in the Specialty field returns providers with Diabetes in the Specialty field as well as providers with Diabetes in a custom field. Starting in Summer ‘24, you can match values in the specified text or text area field, as opposed to matching values in any field. From Setup, in the Quick Find box, enter Provider Search, and then select **Provider Search Settings**. On the Getting Started tab, enable Provider Search Precise Matching. With Provider Search Precise Matching enabled, a search for Diabetes in the Specialty field returns only the providers with Diabetes in the Specialty field. The Provider Search Precise Matching setting doesn’t apply to searches run in the Criteria-Based Search and Filter component.
- Legacy Provider Search uses a Sync Job that runs every 6 hours. On-demand data synchronization is available only in sandbox orgs.
- Legacy Provider Search uses the same data model as Provider Search and Provider Search with Criteria-Based Search and Filter.
- You can continue to add custom fields to the Healthcare Provider and Healthcare Practitioner Facility objects and sync them to the Provider Search Searchable Field object.
- Legacy Provider Search isn’t available in Life Sciences Cloud.