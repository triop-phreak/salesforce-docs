---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 58be4b4c9c2109600e8d876a75494d5adef6d31deb89c8e7d3c7defd0d8ddcaf
title: Considerations for Job Application and Job Posting Search
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_search_considerations.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_search_considerations.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c5c1600e20dd8e8f18ed31eae8874ee065706110f2f3c49c3d4c10e4d76564a5
description: Effectively set up job application search and job posting search by using Criteria-Based Search and Filter.
products:
  - Public Sector
release: "264"
---
# Considerations for Job Application and Job Posting Search

Effectively set up job application search and job posting search by using Criteria-Based Search and Filter.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

See [Considerations for Using Criteria-Based Search and Filter](https://help.salesforce.com/s/articleView?id=ind.criteria_based_search_filter_prereqs.htm&type=5&language=en_US).

## Considerations for Job Application Search

- To enable the Data Processing Engine definition to run successfully, make sure that your source objects don’t have duplicate conditions. The Data Processing Engine definition for job application search returns failed writeback records when:
    - Two or more employment offer records are associated with an application form record
    - Two or more party profile records are associated with a person account
    - Two or more job position recruitment requisition records are associated with the same pair of job position and recruitment requisition records
    - Two or more application form records are associated with the same pair of application form and recruitment requisition records
- If you delete an application form or a person account, or all the person education records associated with a person account, then the Data Processing Engine definition deletes the corresponding job application searchable field record the next time it runs.
- If you delete a record from any other source object, then the Data Processing Engine definition updates the corresponding job application searchable field record the next time it runs. In the updated record, the field from the deleted source record is set to empty.

## Consideration for Job Posting Search

- To enable the Data Processing Engine definition to run successfully, make sure that your source objects don’t have duplicate conditions. The Data Processing Engine definition for job posting search returns failed writeback records when:
    - Two or more pay grade records are associated with a position record
    - Two or more job position recruitment requisition records are associated with the same pair of job position and recruitment requisition records
- If you delete a job position, job position recruitment requisition, position, recruitment posting, or recruitment requisition record, then the Data Processing Engine definition deletes the corresponding job posting searchable field record the next time it runs.
- If you delete an occupation, occupation group, position pay grade, or pay grade record, then the Data Processing Engine definition updates the corresponding job posting searchable field record the next time it runs. In the updated record, the field from the deleted source record is set to empty.