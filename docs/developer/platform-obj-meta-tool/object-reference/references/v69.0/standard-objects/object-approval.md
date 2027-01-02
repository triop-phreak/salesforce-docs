---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bc9f0e29a81cb53cb83236276bbd2531eae6cf8b28d3f41f9c696aa97de51121
title: Approval
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-approval.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-approval.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3c0e231ff7460f70b75494526aa35565d696618756f7746e64052e6cddc855e4
products:
  - Salesforce Platform
---

# Approval

Represents an approval request for a Contract.

## Version

Introduced in API version 4.0.

## Supported Calls

`describeSObjects()`, `query()`, `retrieve()`

## Special Access Rules
- Customer Portal users can't access this object.

## Fields

### ApproveComment

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** Text entered by the user when they approved or rejected this approval request. Required. Limit: 4,000 characters.

### ParentId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** Required. ID of the Contract associated with this approval request. Must be a valid contract ID.
- **Relationship name:** Parent
- **Relationship type:** relationship
- **Refers to:** [Contract](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-contract.html)

### RequestComment

- **Type:** string
- **Properties:** Filter, Nillable, Sort
- **Description:** Text entered by the User who created the approval request. Optional. This field can't be updated after the Approval has been created. Limit: 4,000 characters.

### Status

- **Type:** picklist
- **Properties:** Filter, Group, Restricted picklist, Sort
- **Description:** Required. Status of this approval request. One of the following picklist values:
- **Possible values:**
  - **Pending** — Pending — Specified only when the Approval request is created (`create()` call)
  - **Approved** — Approved — Specified only when the Approval request is approved (`update()` call)
  - **Rejected** — Rejected — Specified when the Approval request is rejected (`update()` call) or when it is created (`create()` call) and immediately rejected for archival/historical purposes.

## Usage

This object allows client applications to programmatically handle approval requests for a Contract. Initially, to request a Contract approval, a client application might create a new Approval request record, specifying the `ParentId`, OwnerId (user approving or rejecting the request), Status (Pending), and (optionally) RequestComment fields. Note that when a client application creates the first approval request, if the value of the Contract `Status` field is Draft, then the Approval `Status` for this record is automatically changed to In Approval Process (see ContractStatus for more information).

A client application might subsequently update an existing Approval request, specifying the `Status` (Approved or `Rejected`) and an `ApproveComment` (required); the `RequestComment` field can't be updated. Updating an Approval record (either to approve or reject) requires the client application to be logged in with “Approve Contract” permission. To update an Approval request, its `Status` must be Pending—a client application can't update an Approval that has already been Approved or Rejected. To re-submit an approval request for a given Contract, a client application must create a new, separate Approval record and repeat the approval process.

Once a Contract has been approved (not rejected), the Contract `LastApprovedDate` field is automatically updated, however the Contract `Status` field isn't updated, it keeps the value InApproval.

An approved Contract must be activated explicitly. Client applications can activate a Contract by setting the value in its `Status` field to Activated, or a User can activate a Contract via the Salesforce user interface.

A Contract can have multiple approval requests in various states (Pending, Approved, and Rejected). In addition, one User can have multiple approval requests associated with the same Contract.

Client applications can't explicitly deleteApproval records. Approval records are deleted automatically if the parent Contract is deleted.

