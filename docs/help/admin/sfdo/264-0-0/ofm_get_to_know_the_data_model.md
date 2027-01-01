---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c691a5930e40942df81cad3bef03df7e22848e3172edd5898e47053b280acfd
title: Get to Know the Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ofm_get_to_know_the_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ofm_get_to_know_the_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2dbc729fe4184f6595858e714b8c9a1877a90783a123f83187a029848e7622d6
description: Learn about the main objects that Outbound Funds Module uses.
products:
  - Nonprofit
release: "264"
---
# Get to Know the Data Model

Learn about the main objects that Outbound Funds Module uses.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/images/icon_note.png)

Note Special thanks to Bill Corkill, Emily Jakubiak, and Nick Lindberg, who also contributed to this documentation.

- **[Funding Program](https://help.salesforce.com/s/articleView?id=sfdo.ofm_get_to_know_the_data_model.htm&release=264.0.0&type=5)**  
    A Funding Program represents a thematic or strategic program that an organization is championing and providing funding for. A parent and numerous children Funding Programs can exist in a hierarchy.
- **[Funding Request](https://help.salesforce.com/s/articleView?id=sfdo.ofm_get_to_know_the_data_model.htm&release=264.0.0&type=5)**  
    A Funding Request is an application for funding. This typically represents applications created and submitted for funding consideration by outside organizations or individuals, but can also be used for internal funding requests. A Funding Request can be linked to an Account, Contact, or User as the applicant.
- **[Review](https://help.salesforce.com/s/articleView?id=sfdo.ofm_get_to_know_the_data_model.htm&release=264.0.0&type=5)**  
    A Review tracks a reviewer's status and feedback about a Funding Request.
- **[Funding Request Role](https://help.salesforce.com/s/articleView?id=sfdo.ofm_get_to_know_the_data_model.htm&release=264.0.0&type=5)**  
    The Funding Request Role tracks Contacts related to a Funding Request. This allows you to add multiple Contacts to a single Funding Request.
- **[Requirement](https://help.salesforce.com/s/articleView?id=sfdo.ofm_get_to_know_the_data_model.htm&release=264.0.0&type=5)**  
    Requirements are deliverables or milestones that are needed for the Funding Request to either be approved or closed.
- **[Disbursement](https://help.salesforce.com/s/articleView?id=sfdo.ofm_get_to_know_the_data_model.htm&release=264.0.0&type=5)**  
    Disbursements are payments, or outgoing funds, that have been made or scheduled to be made to the funding recipient.
- **[GAU Expenditure](https://help.salesforce.com/s/articleView?id=sfdo.ofm_get_to_know_the_data_model.htm&release=264.0.0&type=5)**  
    The GAU Expenditure object connects the Disbursement object to the General Accounting Unit object to show which General Accounting Unit the funds should be disbursed from.

## Funding Program

A Funding Program represents a thematic or strategic program that an organization is championing and providing funding for. A parent and numerous children Funding Programs can exist in a hierarchy.

### Sample Use for Funding Program

A general education grant program and a scholarship fund are both examples of a Funding Program.

## Funding Request

A Funding Request is an application for funding. This typically represents applications created and submitted for funding consideration by outside organizations or individuals, but can also be used for internal funding requests. A Funding Request can be linked to an Account, Contact, or User as the applicant.

### Sample Use for Funding Request

A nonprofit seeking funding for an animal welfare program and a high school senior applying for a scholarship are both examples of Funding Requests.

## Review

A Review tracks a reviewer's status and feedback about a Funding Request.

### Sample Use for Review

The written feedback from a program manager or grant reviewer is an example of a Review record.

## Funding Request Role

The Funding Request Role tracks Contacts related to a Funding Request. This allows you to add multiple Contacts to a single Funding Request.

### Sample Use for Funding Request Role

A grants manager and an external consultant collaborating on an application is an example of using the Funding Request Role to add more than one Contact to a Funding Request.

## Requirement

Requirements are deliverables or milestones that are needed for the Funding Request to either be approved or closed.

### Sample Use for Requirement

An application and a letter of recommendation for a scholarship are both examples of a Requirement.

## Disbursement

Disbursements are payments, or outgoing funds, that have been made or scheduled to be made to the funding recipient.

### Sample Use for Disbursement

An initial payment of $2,500 to a grantee and a $1,000 payment to a scholarship recipient are both examples of a Disbursement.

## GAU Expenditure

The GAU Expenditure object connects the Disbursement object to the General Accounting Unit object to show which General Accounting Unit the funds should be disbursed from.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-outbound_funds_module-264-0-0-production-enus/919b8a7c-5844-40b6-86b6-ecadba524e88/images/icon_note.png)

Note This object is only available if your organization uses NPSP.