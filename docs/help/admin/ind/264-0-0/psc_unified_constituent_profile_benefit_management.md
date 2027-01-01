---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 048bced0d869bc8e403de802c676336793ade8af836cf42801c476ce3679d149
title: Unified Constituent Profile for Benefit Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_unified_constituent_profile_benefit_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_unified_constituent_profile_benefit_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3e231448cb19a6a5ffb534eff141c40b688b463a6c6b54f05c1bf5d692149fe2
description: Bring together constituent benefit information, Einstein-generated summaries, priority alerts, and Data 360 insights on a single account page so your team can work cases from one place.
products:
  - Public Sector
release: "264"
---
# Unified Constituent Profile for Benefit Management

Bring together constituent benefit information, Einstein-generated summaries, priority alerts, and Data 360 insights on a single account page so your team can work cases from one place.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)

Note The Unified Constituent Profile for Benefit Management applies only within the Benefit Management app.

The Unified Constituent Profile for Benefit Management consolidates constituent benefit data in one account page experience. The page shows Einstein-generated summaries of constituent activity, priority alerts for time-sensitive benefit cases, and integrated insights from Data 360, including financial summaries, benefit history, and eligibility-related data.

## Key Components

The Unified Constituent Profile for Benefit Management includes these components.

Constituent Account Record Page

A Lightning record page that organizes the constituent's full profile. The sidebar shows the constituent profile card, household group information, and key financial metrics. The main area shows the Einstein AI summary, the Constituent Benefits Hub dashboard, related lists, and record detail.

Benefit Assignment Record Page

A Lightning record page for individual benefit assignments. The sidebar shows the AI Interaction Summary and Timeline. The main area shows record detail, related lists, the Benefit Summary tab, and the Benefit Disbursement Summary dashboard.

Einstein Generative AI Summaries

Generates AI summaries of household members, benefit assignments, and urgent actions on the constituent account page.

Benefit Assignment Summaries

Three prompt templates generate contextual summaries for benefit assignment records: Summarize Benefit Assignment, Summarize Benefit Assignment Interactions, and Summarize Last Benefit Assignment Interaction.

Recertification Reminder Emails

Generates personalized recertification reminder emails for benefit assignment contacts.

Household Group Information

Renders household and relationship data with an Actionable Relationship Center (ARC) graph that shows household and person account relationships.

Tableau Next Dashboards

Two prebuilt dashboards ship with this feature. Constituent Benefits Hub and Benefit Disbursement Summary visualize benefit assignments, disbursement history, and application data, backed by the Unified Constituent BM Semantic Model.

Background Data Components

Data transforms and FlexCards retrieve account details, household and person account information, and party category tags to populate the profile cards and record pages.

## Use Cases

A constituent calls the agency, concerned about a missing food assistance payment for the current month. Using the Unified Constituent Profile, the caseworker accesses the constituent's full profile, understands the situation, and identifies a pending recertification as the reason the benefit wasn't received. The caseworker resolves the question from a single page without navigating multiple systems and screens.

An eligibility worker receives an alert that an appeal is raised for a case. The worker reviews the case and uses the profile to check what benefits a constituent receives, why they're eligible, when the next payment is due, and whether any required follow-ups remain, all from one account page.

- **[Enable Unified Constituent Profile for Benefit Management](https://help.salesforce.com/s/articleView?id=ind.psc_enable_unified_constituent_profile_benefit_management.htm&release=264.0.0&type=5)**  
    Set up the unified account page experience for benefit management caseworkers. Complete the analytics setup, deploy datakits, turn on the feature with Salesforce Go or manually, and assign permission sets to your users.
- **[Configure Einstein Generative AI for Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_configure_einstein_generative_ai_public_sector.htm&release=264.0.0&type=5)**  
    Turn on Einstein and Einstein Generative AI for Public Sector so caseworkers can generate AI-powered summaries on constituent Account records.
- **[Assign the Unified Constituent Account Record Page to Person Account Records](https://help.salesforce.com/s/articleView?id=ind.psc_assign_unified_constituent_account_record_page.htm&release=264.0.0&type=5)**  
    Activate the Lightning record page and assign it to Person Account record types so that Person Account records in the Benefit Management app use the custom Public Sector Cloud layout.

#### See Also

- [Enable Unified Constituent Profile for Benefit Management](https://help.salesforce.com/s/articleView?id=ind.psc_enable_unified_constituent_profile_benefit_management.htm&release=264.0.0&type=5 "Set up the unified account page experience for benefit management caseworkers. Complete the analytics setup, deploy datakits, turn on the feature with Salesforce Go or manually, and assign permission sets to your users.")
- [Configure Einstein Generative AI for Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_configure_einstein_generative_ai_public_sector.htm&release=264.0.0&type=5 "Turn on Einstein and Einstein Generative AI for Public Sector so caseworkers can generate AI-powered summaries on constituent Account records.")
- [Assign the Unified Constituent Account Record Page to Person Account Records](https://help.salesforce.com/s/articleView?id=ind.psc_assign_unified_constituent_account_record_page.htm&release=264.0.0&type=5 "Activate the Lightning record page and assign it to Person Account record types so that Person Account records in the Benefit Management app use the custom Public Sector Cloud layout.")
- [Set Up Tableau Next Dashboards in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_lpi_tableau_next_setup.htm&release=264.0.0&type=5 "Deploy Tableau Next dashboards by enabling the feature, installing the app, assigning the record page, and assigning permissions.")