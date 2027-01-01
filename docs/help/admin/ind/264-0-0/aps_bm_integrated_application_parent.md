---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b1eef769cacce381ca0001b519f2da62d0ddb7dfbc991ac50913db8ab9fbda5
title: Unified Intake for Multiple Benefit Programs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_bm_integrated_application_parent.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_bm_integrated_application_parent.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 519c11c9eb8ecc272f15a5c860a02dd602522b6e74f76b53372cd462169ed98c
description: Learn how Integrated Application enables constituents to apply for multiple benefits, such as Supplemental Nutrition Assistance Program (SNAP) and Low Income Home Energy Assistance Program (LIHEAP), through a single intake application.
products:
  - Public Sector
release: "264"
---
# Unified Intake for Multiple Benefit Programs

Learn how Integrated Application enables constituents to apply for multiple benefits, such as Supplemental Nutrition Assistance Program (SNAP) and Low Income Home Energy Assistance Program (LIHEAP), through a single intake application.

### Required Editions

Provide a unified digital front door for constituents to pre-screen, apply for, manage, and renew all benefits and services, reducing applicant confusion and duplicative effort.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Applying for help can feel overwhelming, especially when every program asks for the same household and income details all over again. Integrated Application removes that burden. Constituents complete one guided application on your Benefit Assistance portal. They answer common questions once, upload their documents, discover all eligible benefits and apply for multiple programs such as SNAP and LIHEAP, at the same time. Behind the scenes, the system evaluates their potential eligibility across all programs simultaneously, so there's no waiting on separate reviews.

## How Integrated Application Works

A constituent signs in to the Benefit Assistance portal, answers a set of common questions, and uploads identity and income documents. Unstructured Document Processing reads those documents and pre-fills details into the form directly, so constituents don't have to re-type what they've already provided. The application then pre-screens the household, shows which programs they may qualify for, and asks the additional program-specific questions that apply. The constituent reviews and submits one application.

## Key Capabilities

- Unified Intake Flow: Constituents answer household, income, and other financial questions once, instead of repeating them across benefit programs.
- Intelligent Document AI Pre-Fill: When constituents upload supporting files, such as pay stubs or utility bills, Unstructured Document Processing (UDP) extracts and fills in demographic and financial fields automatically.
- Parallel Eligibility Screening: Business Rules Engine expression sets check constituent details against multiple programs' eligibility requirements at the same time.
- Dynamic Form Sequencing: The intake form shows or hides program-specific questions based on pre-screening results, so constituents only see what's relevant to them.
- [Support for Authorized Representative](https://help.salesforce.com/s/articleView?id=ind.aps_authorized_representative.htm&type=5&language=en_US): Representatives can apply on a constituent's behalf when needed.
- Headless Data Persistence: Context Service manages application data across profiles, household members, income, expenses, and assets through unified Connect APIs, with no manual data mapping required.

## Business Benefits

 
| Benefit | Impact |
| --- | --- |
| Reduced Constituent Effort | Shortens application time by removing repetitive data entry and pre-filling known details. |
| Complete Transparency for the Constituent | Identifies all benefits programs that constituent is potentially eligible for providing clarity and transparency across the process. |
| Improved Data Accuracy | Reduces manual entry errors with AI document extraction and built-in validation rules. |
| Faster Determination Times | Gives constituents real-time preliminary eligibility results during intake, when possible, easing review bottlenecks. |
| Lower Agency Processing Costs | Gives caseworkers one consolidated view of a constituent's submissions across all requested programs. |

## Considerations and Limits

Before setting up or customizing Integrated Application, keep these in mind:

- Upgrade Continuity: The upgrade to Winter '27 preserves your existing Benefit Management setup, capabilities, and records. Existing benefit records remain untouched and accessible in your current experience, they aren't ported into Integrated Application. You can set up and use Integrated Application without changing your current setup, however, we recommend that contituents users apply for new benefits using Integrated Application.
- Customization Updates: Customizations implemented prior to Winter ‘27 don't transfer automatically to Integrated Application. Reconfigure them to work with Integrated Application.
- Data Model Change: Integrated Application creates Application Form and related records instead of Individual Application records. Before you adopt it, review any reports, flows, or integrations that depend on Individual Application records and update them for the new data model. See [Benefit Management Data Model](https://developer.salesforce.com/docs/platform/data-models/guide/benefit-management.html).
- SNAP Support: Supplemental Nutrition Assistance Program (SNAP) is supported in Integrated Application workflow only. To offer SNAP as part of a unified intake, adopt Integrated Application.
- File Size Cap: Individual files uploaded for verification during intake can't exceed 10 MB.
- File Limits: Administrators can configure file limits per section component. By default, constituents can upload up to 10 files per section (for example, 10 under Household Members, 10 under Income).
- Naming Standards: If you reuse standard Omniscripts, decision tables, or expression sets, retain the exact API names provided. Custom expression sets and decision tables aren't bound by these naming conventions.
- Mandatory Render Objects: Omniscripts and FlexCards need configured Application Render Methods, Stage Definitions, and Action Plan Templates to work within the intake framework.

- **[Integrated Application Prerequisites](https://help.salesforce.com/s/articleView?id=ind.aps_bm_ia_integrated_application_prerequisites.htm&release=264.0.0&type=5)**  
    Enable the core org settings, permissions, and prerequisite features that Integrated Application depends on, before setting up any intake configuration.
- **[Configure Picklist Values for Integrated Application](https://help.salesforce.com/s/articleView?id=ind.aps_bm_ia_configure_picklist_values.htm&release=264.0.0&type=5)**  
    Some picklist fields on the Integrated Application objects don't have predefined values. Review the fields and add the required values.
- **[Configure Document Schema for Integrated Application](https://help.salesforce.com/s/articleView?id=ind.aps_bm_ia_configure_document_schema.htm&release=264.0.0&type=5)**  
    Create a document schema configuration that defines the fields and tables Unstructured Document Processing (UDP) extracts from the uploaded documents.
- **[Create Benefits and Eligibility Rules](https://help.salesforce.com/s/articleView?id=ind.aps_bm_ia_create_benefits_and_eligibility_rules.htm&release=264.0.0&type=5)**  
    Set up benefit program such as the LIHEAP and SNAP, and the rules that determine who qualifies for them.
- **[Set Up the Integrated Application Intake Process](https://help.salesforce.com/s/articleView?id=ind.aps_bm_ia_set_up_the_intake_process.htm&release=264.0.0&type=5)**  
    Offer admins a connected form framework that powers a seamless, guided intake experience for constituents applying to benefit programs.
- **[Overview of Integrated Application Guided Flow](https://help.salesforce.com/s/articleView?id=ind.aps_bm_integrated_application_guided_flow.htm&release=264.0.0&type=5)**  
    The Integrated Application guided flow gives public-assistance applicants and their representatives a streamlined, single application process on an Experience Cloud site. Applicants can apply for benefit programs such as the Supplemental Nutrition Assistance Program (SNAP) and Low-Income Home Energy Assistance Program (LIHEAP), evaluate their eligibility, and submit their information in one continuous experience.