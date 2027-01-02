---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: f0ffa1c1396e2800d97f98e8d59ddb967ec4bae750a691c885095a9679d98250
title: EntpDealTeamMember
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/revenue-cloud/revenue-management/guides/rev-lifecycle-mgmt/quote-order-capture/standard-objects/sforce-api-objects-entpdealteammember.md
canonical_url: https://developer.salesforce.com/docs/revenue/revenue-management/guide/sforce-api-objects-entpdealteammember.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 08ac2e8ba120aaff41aa8465f11a4a05f19417e60f21713789c84a66fc517424
products:
  - Revenue Cloud
---

# EntpDealTeamMember

Represents a user or contact who is on the team for an enterprise deal. Use this object to assign people, such as internal sales staff, partners, or external buyer contacts, to an enterprise deal and to define each person’s role on the deal.

## Version

This object is available in API version 69.0 and later.

## Supported Calls

`create()`, `delete()`, `describeLayout()`, `describeSObjects()`, `getDeleted()`, `getUpdated()`, `query()`, `retrieve()`, `undelete()`, `update()`, `upsert()`

## Special Access Rules

The Enterprise Deals feature is available only in orgs where Salesforce has turned it on. This object isn’t available in other orgs.

## Fields

### EntpDealId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort
-   **Description**: The ID of the enterprise deal that the team member belongs to. This field is a relationship field.
-   **Relationship Name**: EntpDeal
-   **Relationship Type**: Master-detail
-   **Refers To**: EntpDeal (the master object)

### MemberRole

-   **Type**: picklist
-   **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: The role that the team member has on the deal, such as Legal Counsel or Renewals Manager. In `Lead Sales Rep / GAM`, GAM stands for Global Account Manager.
-   **Possible values**:

    -   `Channel Partner`
    -   `Deal Desk Approver`
    -   `Deal Strategist / Finance`
    -   `Distributor`
    -   `External Buyer Contact`
    -   `Lead Sales Rep / GAM`
    -   `Legal Counsel`
    -   `Renewals Manager`
    -   `Reseller`
    -   `Sales & Revenue Ops`
    -   `Sales Manager / Executive`
    -   `Solution Engineer / CE`
    -   `Solution Modeler`
    -   `Supporting Sales Rep`

### ParticipantType

-   **Type**: picklist
-   **Properties**: Create, Defaulted on create, Filter, Group, Restricted picklist, Sort, Update
-   **Description**: Indicates whether the team member is part of your company (`Internal`) or outside your company (`External`).
-   **Default value**: `Internal`

### TeamMemberId

-   **Type**: reference
-   **Properties**: Create, Filter, Group, Sort, Update
-   **Description**: The ID of the user or contact who is on the deal team. For an internal team member, specify a user. For an external team member, specify a contact or a community user, such as a customer or partner user. This field is a polymorphic relationship field.
-   **Relationship Name**: TeamMember
-   **Refers To**: Contact, User

