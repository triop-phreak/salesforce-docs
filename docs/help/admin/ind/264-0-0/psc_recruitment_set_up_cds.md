---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5834d937d4f1ba805dcd17242806bface787e4f21c877ff096fc42824e9afa23
title: Set Up Compliant Data Sharing for Talent Recruitment Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_set_up_cds.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_set_up_cds.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c02c7ec45b44f2b531096ef06cab751b8ba1c294cecf8d72b5a770fecc2c58a5
description: Configure compliant data sharing for the Application Form, Application Form Evaluation, and Recruitment Requisition objects to control user access to their records.
products:
  - Public Sector
release: "264"
---
# Set Up Compliant Data Sharing for Talent Recruitment Management

Configure compliant data sharing for the Application Form, Application Form Evaluation, and Recruitment Requisition objects to control user access to their records.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

Compliant Data Sharing works when a supported object’s org-wide sharing default is Private or Public Read-Only. If the sharing default is set to Public Read/Write, everyone can access that object and Compliant Data Sharing has no effect on a participant’s access to a record.

## Enable Compliant Data Sharing for Objects and Create Participant Roles

1. Enable compliant data sharing for Application Form, Application Form Evaluation, and Recruitment Requisition.
    
    See [Enable compliant data sharing](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_enable_objects.htm&type=5&language=en_US).
2. Create these participant roles.
    
       
    | participant role | Application Form | Application Form Evaluation | Recruitment Requisition |
    | --- | --- | --- | --- |
    | HR Specialist | Read/Write | Read/Write | Read/Write |
    | Hiring Manager | Read Only | Read Only | Read/Write |
    | Interviewer | Read Only | Read Only | \- |
    
    See [Add Participant Roles for Compliant Data Sharing Enabled Objects](https://help.salesforce.com/s/articleView?id=ind.fsc_admin_cds_add_part_roles.htm&type=5&language=en_US).