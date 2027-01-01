---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2be9c56ea7c00c5612d20ebed02d0498f72365cccf121a5cf7130f3181dd123a
title: Agentic Application Intake for License and Permit Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_agentic_application_intake.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_agentic_application_intake.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: cb94776c654d334fbbf43f77867eadc9055912fc30eddc119a5fd4cfb63b0717
description: Applicants complete license and permit applications in one guided flow, with an agent alongside to answer questions and help them fill in fields.
products:
  - Public Sector
release: "264"
---
# Agentic Application Intake for License and Permit Applications

Applicants complete license and permit applications in one guided flow, with an agent alongside to answer questions and help them fill in fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Applying for a license or a permit often means filling in the same details across several forms. Agentic Application Intake replaces that with a single intake flow. Applicants answer pre-screening questions to find out which licenses and permits they need. They then complete one application and get help from an agent without leaving the page. For how one application holds more than one license or permit, see [Application Forms for Licensing and Permitting](https://help.salesforce.com/s/articleView?id=ind.psc_application_forms_for_licensing_and_permitting.htm&release=264.0.0&type=5 "An applicant can request more than one license or permit on a single application. Agentic Application Intake isn't required.").

Agentic Application Intake supports these capabilities.

- Pre-screening that identifies which licenses or permits apply to an applicant's situation.
- An agent that answers questions about the application process and guides applicants through fields in their own words.
- Document upload that fills in fields from the contents of the document, using Unstructured Document Processing.
- A save-and-resume option that holds an application in progress until the applicant returns to it.
- Status tracking for a submitted application from the Applicant Portal.

## How Reviewers Work with Submissions

Reviewers open the submitted application on the Application Form record page. The highlights panel and the Details tab show the key fields, including the application stage, and the Related tab lists the records that the application generated. Reviewers approve or reject the application through your agency's approval process. In the default LPI Application Form Approval process, rejecting an application returns it to the applicant.

A returned application keeps its stage, and its Returned checkbox is selected. The reviewer's rejection comment is saved as the application's return reason. The application then appears in the applicant's returned applications list, along with the reason it came back.

## What to Know Before You Start

- Agentic Application Intake uses standard Salesforce flows for the intake experience. It doesn't use OmniStudio.
- One application for multiple licenses and permits doesn't require Agentic Application Intake. Individual Application and Business License Application remain available, and applications created on those objects continue to work.
- No new permission set license ships with this feature. Agentic Application Intake uses your existing Public Sector licenses, and the Agentforce for Public Sector for Community permission set license covers portal users.

- **[Complete the Agentic Application Intake Prerequisites](https://help.salesforce.com/s/articleView?id=ind.aps_complete_the_agentic_application_intake_prerequisites.htm&release=264.0.0&type=5)**  
    Before you set up Agentic Application Intake, turn on the features it uses.
- **[Set Up Agentic Application Intake for Licenses and Permits](https://help.salesforce.com/s/articleView?id=ind.aps_agentic_application_intake_setup.htm&release=264.0.0&type=5)**  
    Create an agent from the Application Intake template, clone and activate the intake flow and the return-reason flow, add the Flow Agent Container to your site, and assign permission sets to applicants.
- **[Apply for a License or Permit with Agentic Application Intake](https://help.salesforce.com/s/articleView?id=ind.aps_agentic_application_intake_apply.htm&release=264.0.0&type=5)**  
    Start a license or permit application from the Applicant Portal, and complete it in a guided flow with help from an agent.
- **[Review a Submitted License or Permit Application](https://help.salesforce.com/s/articleView?id=ind.aps_agentic_application_intake_review.htm&release=264.0.0&type=5)**  
    Open a submitted license or permit application, review what the applicant provided, and then approve, return, or reject it.