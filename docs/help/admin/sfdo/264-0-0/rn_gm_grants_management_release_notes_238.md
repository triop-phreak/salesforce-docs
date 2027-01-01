---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 18c44ab53965993e94780c01cbc711eb8c4577fc828e0889051f4901723d8535
title: Grants Management Summer '22 Release Notes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/rn_gm_grants_management_release_notes_238.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.rn_gm_grants_management_release_notes_238.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 003785feaf5d20d3bddadca0def3d3379c84b8a99129f5da1fe48e240431453c
description: Learn what's in Grants Management (version 1.21) in Summer '22.
products:
  - Education
release: "264"
---
# Grants Management Summer '22 Release Notes

Learn what's in Grants Management (version 1.21) in Summer '22.

- **[Critical Changes](https://help.salesforce.com/s/articleView?id=sfdo.rn_gm_grants_management_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the critical changes delivered in Grants Management (version 1.21) in Summer '22.
- **[Changes](https://help.salesforce.com/s/articleView?id=sfdo.rn_gm_grants_management_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the enhancements in Grants Management (version 1.21) in Summer '22.
- **[New Metadata](https://help.salesforce.com/s/articleView?id=sfdo.rn_gm_grants_management_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new metadata in Grants Management (version 1.21) in Summer '22.

## Critical Changes

Learn about the critical changes delivered in Grants Management (version 1.21) in Summer '22.

- **[Review Workspace Improvements](https://help.salesforce.com/s/articleView?id=sfdo.rn_gm_grants_management_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the improvements for Review Workspace in Grants Management (version 1.21) in Summer '22.

### Review Workspace Improvements

Learn about the improvements for Review Workspace in Grants Management (version 1.21) in Summer '22.

- Grants portal users see the same Review Workspace you configured in Salesforce.
- We improved functionality and stability of editing the Review Workspace. Users now need to save updates to the workspace because autosave is turned off.

## Changes

Learn about the enhancements in Grants Management (version 1.21) in Summer '22.

- **[Invite Collaboration in Grants Portal](https://help.salesforce.com/s/articleView?id=sfdo.rn_gm_grants_management_release_notes_238.htm&release=264.0.0&type=5)**  
    Your grantseekers can now invite collaborators to help complete the application.
- **[Reviewers in Grants Portal](https://help.salesforce.com/s/articleView?id=sfdo.rn_gm_grants_management_release_notes_238.htm&release=264.0.0&type=5)**  
    External reviewers can now review Funding Requests in the grants portal.
- **[Review Workspace Improvements](https://help.salesforce.com/s/articleView?id=sfdo.rn_gm_grants_management_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the improvements for Review Workspace in Grants Management (version 1.21) in Summer '22.
- **[Community Ideas Delivered](https://help.salesforce.com/s/articleView?id=sfdo.rn_gm_grants_management_release_notes_238.htm&release=264.0.0&type=5)**  
    Check out the features delivered thanks to community input.

### Invite Collaboration in Grants Portal

Your grantseekers can now invite collaborators to help complete the application.

- [Use the Grants Management Flow Installer](https://help.salesforce.com/s/articleview?id=sfdo.gm_install_grants_management_flows.htm) to add the Grants Management: Send Invitations to Collaborators (Sample) and Grants Management: Share Account and Contact with Collaborators (Sample) flows.
- Follow the instructions in [Enable Funding Request Collaboration](https://help.salesforce.com/s/articleview?id=sfdo.gm_enable_fnd_request_collab.htm).
- In Salesforce CRM:
    - If grantmakers need to [Invite a Grantseeker to Apply](https://help.salesforce.com/s/articleview?id=sfdo.gm_invite_grantseeker_to_apply.htm) in addition to managing collaborators, edit your Funding Request Lightning page layouts and replace the Invite Applicant component with the Funding Request Button Group component. This new component includes the Invite Applicant and Manage Collaborators buttons.
    - Assign the `FundingRequestInvitationController` Apex permission to the Funding Program Portal guest user profile to allow unauthenticated users to decline collaborator invitations.
    - Assign `FundingRequestInvitationController` and `FundingRequestCollaboratorController` Apex permissions to the Grantseeker Plus Login profile.
- In the grants portal, add the Community Manage Collaborators Button component to your Funding Request object.

Learn more in [Add or Remove Funding Request Collaborators](https://help.salesforce.com/s/articleview?id=sfdo.gm_add_remove_funding_req_collab.htm).

### Reviewers in Grants Portal

External reviewers can now review Funding Requests in the grants portal.

- [Use the Grants Management Flow Installer](https://help.salesforce.com/s/articleview?id=sfdo.gm_install_grants_management_flows.htm) to add the Grants Management: Email the Assigned Reviewer (Sample) flow.
- Follow the instructions in .[Configure Portal for External Reviews](https://help.salesforce.com/s/articleview?id=sfdo.gm_config_portal_external_review.htm)
- In Salesforce CRM, update your Review page layouts to include Display Start Date and Display End Date.
- In the grants portal:
    - Add the Reviews object, and set the Reviews Record List to use the Standard layout for both In Progress Reviews and Submitted Reviews list views.
    - Assign the Grants Management: Review Workspace - Evaluate Funding Request permission set to users submitting reviews in your grants portal.

Learn more in [Create and Customize Reviews](https://help.salesforce.com/s/articleview?id=sfdo.gm_manage_reviews.htm).

### Review Workspace Improvements

Learn about the improvements for Review Workspace in Grants Management (version 1.21) in Summer '22.

- Grants portal users see the same Review Workspace you configured in Salesforce.
- We improved functionality and stability of editing the Review Workspace. Users now need to save updates to the workspace because autosave is turned off.

### Community Ideas Delivered

Check out the features delivered thanks to community input.

- [Idea delivered:](https://ideas.salesforce.com/s/idea/a0b8w00000gdaveuaz/improve-the-sharing-sets-of-the-grantee-portal) Improve the sharing sets of the Grantee Portal
- [Idea delivered](https://ideas.salesforce.com/s/idea/a0b8w00000h3ngnuar/external-reviewer-portal): External Reviewer Portal

## New Metadata

Learn about the new metadata in Grants Management (version 1.21) in Summer '22.

- **[Objects](https://help.salesforce.com/s/articleView?id=sfdo.rn_gm_grants_management_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new objects in Grants Management (version 1.21) in Summer '22.
- **[Fields](https://help.salesforce.com/s/articleView?id=sfdo.rn_gm_grants_management_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new fields in Grants Management (version 1.21) in Summer '22.
- **[Lightning Web Components](https://help.salesforce.com/s/articleView?id=sfdo.rn_gm_grants_management_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new Lightning web components in Grants Management (version 1.21) in Summer '22.
- **[Flows](https://help.salesforce.com/s/articleView?id=sfdo.rn_gm_grants_management_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new flows in Grants Management (version 1.21) in Summer '22.
- **[Permission Sets](https://help.salesforce.com/s/articleView?id=sfdo.rn_gm_grants_management_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new permission sets in Grants Management (version 1.21) in Summer '22.
- **[Apex Classes](https://help.salesforce.com/s/articleView?id=sfdo.rn_gm_grants_management_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new Apex classes in Grants Management (version 1.21) in Summer '22.
- **[Custom Metadata Types](https://help.salesforce.com/s/articleView?id=sfdo.rn_gm_grants_management_release_notes_238.htm&release=264.0.0&type=5)**  
    Learn about the new custom metadata types in Grants Management (version 1.21) in Summer '22.

### Objects

Learn about the new objects in Grants Management (version 1.21) in Summer '22.

- Funding Request Collaborator
- Funding Request Collaborator Invitation

### Fields

Learn about the new fields in Grants Management (version 1.21) in Summer '22.

- Funding Request: Collaborator Group ID
- Review: Display End Date
- Review: Display Start Date
- Review: Review URL

### Lightning Web Components

Learn about the new Lightning web components in Grants Management (version 1.21) in Summer '22.

- Community Manage Collaborators Button
- Funding Request Button Group
- Manage Collaborators Button

### Flows

Learn about the new flows in Grants Management (version 1.21) in Summer '22.

[Use the Grants Management Flow Installer](https://help.salesforce.com/s/articleview?id=sfdo.gm_install_grants_management_flows.htm) to add these flows to your org.

- Grants Management: Email the Assigned Reviewer (Sample)
- Grants Management: Send Invitations to Collaborators (Sample)
- Grants Management: Share Account and Contact with Collaborators (Sample)

### Permission Sets

Learn about the new permission sets in Grants Management (version 1.21) in Summer '22.

- Grants Management: Funding Request - Manage Collaborators
- Grants Management: Review Workspace - Evaluate Funding Request

### Apex Classes

Learn about the new Apex classes in Grants Management (version 1.21) in Summer '22.

- FundingRequestCollaboratorController
- FundingRequestCollaboratorService
- FundingRequestCollaboration
- FundingRequestSelector
- GrantsManagementSetting

### Custom Metadata Types

Learn about the new custom metadata types in Grants Management (version 1.21) in Summer '22.

- Grants Management Settings
- Grants Management: Review Status Mapping