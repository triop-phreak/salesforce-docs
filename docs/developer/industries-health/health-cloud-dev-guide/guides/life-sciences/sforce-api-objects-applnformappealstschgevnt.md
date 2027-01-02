---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ba77ce61774403e91b0b56e23b8206ea977e8afe365e309bdd5028db17ab6261
title: ApplnFormAppealStsChgEvnt
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/health-cloud-dev-guide/guides/life-sciences/sforce-api-objects-applnformappealstschgevnt.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-applnformappealstschgevnt.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 68ec50aba9a9628ef446fa9ba5f77e4ad8bd612b15982e4aba938c6bf286f4ba
products:
  - Life Sciences
---

# ApplnFormAppealStsChgEvnt

Notifies subscribers of changes to the status of an appeal filed against a Financial Assistance Program. This object is available in API version 63.0 and later.

## Supported Calls

`create()`, `describeSObjects()`

## Special Access Rules

This object is available to users with Health Cloud Starter and Manage Financial Assistance Program permission set.

## Fields

### AppealIdentifier

-   **Type**: string
-   **Properties**: Create, Nillable
-   **Description**: The identifier of an appeal that has a status change.

### AppealStatus

-   **Type**: picklist
-   **Properties**: Create, Nillable, Restricted picklist
-   **Description**: Specifies the status of an appeal.
-   **Possible values**:

    -   `Accepted`
    -   `Rejected`

### ApplicationFormIdentifier

-   **Type**: string
-   **Properties**: Create, Nillable
-   **Description**: The identifier of the application associated with an appeal.

### EventCreationDateTime

-   **Type**: dateTime
-   **Properties**: Create, Nillable
-   **Description**: The date and time when the event was created.

