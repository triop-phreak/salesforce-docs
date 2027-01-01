---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 61584a0b2ad5619e6e53fc0528cfa488e724ef65b399bbf70e13075bb085d92b
title: Overview of Application Summary and Review Panes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_application_summary_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_application_summary_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5bf6ba7c9efeead4166a10c74bfe83ae5aaed37598cba9c5a1880fff5bfca015
description: Recruiters, hiring managers, and interviewers can quickly look at the key details from a job application on the application summary pane. Recruiters, hiring managers, interviewers, and applicants can use the application review pane to check all the information and supporting documents in a job application.
products:
  - Public Sector
release: "264"
---
# Overview of Application Summary and Review Panes

Recruiters, hiring managers, and interviewers can quickly look at the key details from a job application on the application summary pane. Recruiters, hiring managers, interviewers, and applicants can use the application review pane to check all the information and supporting documents in a job application.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

In the Talent Recruitment Management data model, the information from a job application is stored in multiple objects. The application summary and the application review panes simplify the application screening and review tasks for users by consolidating and showing the data from these objects.

The application summary pane is preconfigured on these pages.

- Talent Recruitment Management app: On the Application Processing tab of an application form’s record page.
- Employee Site: On the Details tab of an application form’s record page.

An Omnistudio Flexcard shows the application summary. An Omnistudio Data Mapper gets the data that the Flexcard shows. Customize these components to show the details relevant to your users in the application summary.

Users can access the application review pane in one of these ways.

- Career Site: Applicants can see the application review pane on the Details tab of an application form’s record page.
- Talent Recruitment Management app: Recruiters and HR specialists can click the **Review Application** button on the application summary header to see the application review pane.
- Employee Site: Hiring managers and interviewers can click the **Review Application** button on the application summary header to see the application review pane.

A nested set of Omnistudio Flexcards shows the consolidated job application information in the application review pane. Omnistudio Integration Procedures and Data Mappers get the data that Flexcards show. If you customized the job application guided flow, modify the Omnistudio components for the application review pane so that users can access the details and documents that applicants provide in the job application.

- **[Application Summary and Application Review Components](https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_application_summary_review_components.htm&release=264.0.0&type=5)**  
    Public Sector includes these Omnistudio components for the application summary and application review panes.