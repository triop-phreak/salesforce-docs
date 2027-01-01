---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37cc537d7671758d5050ffb9f48db2e07fa177780bbb4a1774b6e66f8aeb36ee
title: Get to Know the Data Model
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/gm_get_to_know_the_data_model.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.gm_get_to_know_the_data_model.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 87a3964060b8a0d21b2f1622a47defb7432724e1e391cf0e704fda0d5e3af5d9
description: Learn what's included in Salesforce Grants Management.
products:
  - Nonprofit
release: "264"
---
# Get to Know the Data Model

Learn what's included in Salesforce Grants Management.

Grants Management leverages the Outbound Funds Module data model.

- **[Funding Program](https://help.salesforce.com/s/articleView?id=sfdo.gm_get_to_know_the_data_model.htm&release=264.0.0&type=5)**  
    A Funding Program represents a thematic or strategic program that an organization is championing and providing funding for. A parent and numerous children Funding Programs can exist in a hierarchy.
- **[Funding Request](https://help.salesforce.com/s/articleView?id=sfdo.gm_get_to_know_the_data_model.htm&release=264.0.0&type=5)**  
    A Funding Request is an application for funding. This typically represents applications created and submitted for funding consideration by outside organizations or individuals, but can also be used for internal funding requests. A Funding Request can be linked to an Account, Contact, or User as the applicant.
- **[Review](https://help.salesforce.com/s/articleView?id=sfdo.gm_get_to_know_the_data_model.htm&release=264.0.0&type=5)**  
    A Review tracks a reviewer's status and feedback about a Funding Request.
- **[Funding Request Role](https://help.salesforce.com/s/articleView?id=sfdo.gm_get_to_know_the_data_model.htm&release=264.0.0&type=5)**  
    The Funding Request Role tracks Contacts related to a Funding Request. This allows you to add multiple Contacts to a single Funding Request.
- **[Funding Request Collaborator](https://help.salesforce.com/s/articleView?id=sfdo.gm_get_to_know_the_data_model.htm&release=264.0.0&type=5)**  
    The Funding Request Collaborator tracks users who have access to a Funding Request to collaborate on the application. Use the Manage Collaborators component on the Funding Request to manage records for this object. The Manage Collaborators component includes automation to control users' access to Funding Requests.
- **[Funding Request Collaborator Invitation](https://help.salesforce.com/s/articleView?id=sfdo.gm_get_to_know_the_data_model.htm&release=264.0.0&type=5)**  
    The Funding Request Collaborator Invitation tracks users invited to collaborate on a Funding Request. These users don't have access to the application until they accept the invitation. Use the Manage Collaborators component on the Funding Request to manage records for this object. In the rare case when an applicant accidentally invites the wrong person, deactivate the invitation link by deleting the invitee's Funding Request Collaborator Invitation record.
- **[Requirement](https://help.salesforce.com/s/articleView?id=sfdo.gm_get_to_know_the_data_model.htm&release=264.0.0&type=5)**  
    Requirements are deliverables or milestones that are needed for the Funding Request to either be approved or closed.
- **[Disbursement](https://help.salesforce.com/s/articleView?id=sfdo.gm_get_to_know_the_data_model.htm&release=264.0.0&type=5)**  
    Disbursements are payments, or outgoing funds, that have been made or scheduled to be made to the funding recipient.
- **[Budget](https://help.salesforce.com/s/articleView?id=sfdo.gm_get_to_know_the_data_model.htm&release=264.0.0&type=5)**  
    A Budget is the amount of funds you plan to award for a particular objective during a specific time frame.
- **[Budget Allocation](https://help.salesforce.com/s/articleView?id=sfdo.gm_get_to_know_the_data_model.htm&release=264.0.0&type=5)**  
    A Budget Allocation represents funds earmarked for award or that were awarded from the parent Budget.
- **[GAU Expenditure](https://help.salesforce.com/s/articleView?id=sfdo.gm_get_to_know_the_data_model.htm&release=264.0.0&type=5)**  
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

## Funding Request Collaborator

The Funding Request Collaborator tracks users who have access to a Funding Request to collaborate on the application. Use the Manage Collaborators component on the Funding Request to manage records for this object. The Manage Collaborators component includes automation to control users' access to Funding Requests.

## Funding Request Collaborator Invitation

The Funding Request Collaborator Invitation tracks users invited to collaborate on a Funding Request. These users don't have access to the application until they accept the invitation. Use the Manage Collaborators component on the Funding Request to manage records for this object. In the rare case when an applicant accidentally invites the wrong person, deactivate the invitation link by deleting the invitee's Funding Request Collaborator Invitation record.

## Requirement

Requirements are deliverables or milestones that are needed for the Funding Request to either be approved or closed.

### Sample Use for Requirement

An application and a letter of recommendation for a scholarship are both examples of a Requirement.

## Disbursement

Disbursements are payments, or outgoing funds, that have been made or scheduled to be made to the funding recipient.

### Sample Use for Disbursement

An initial payment of $2,500 to a grantee and a $1,000 payment to a scholarship recipient are both examples of a Disbursement.

## Budget

A Budget is the amount of funds you plan to award for a particular objective during a specific time frame.

### Sample Use for Budget

An example of a budget is an organization has $1,000,000 to give away for habitat restorations throughout a given year.

## Budget Allocation

A Budget Allocation represents funds earmarked for award or that were awarded from the parent Budget.

### Sample Use for Budget Allocation

Funds granted to a nonprofit to support a habitat restoration project is an example of a Budget Allocation.

## GAU Expenditure

The GAU Expenditure object connects the Disbursement object to the General Accounting Unit object to show which General Accounting Unit the funds should be disbursed from.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-grants_management-264-0-0-production-enus/c86830f3-b90b-4e81-80f7-ed93206781af/images/icon_note.png)

Note This object is only available if your organization uses NPSP.