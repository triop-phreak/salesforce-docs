---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 38c7785bd891adaa35ee486f727a8189c491936fb65aa6660195373a3b2a55f9
title: DigitalSignatureRequest
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-health/life-sciences-dev-guide/guides/life-sciences/sforce-api-objects-digitalsignaturerequest.md
canonical_url: https://developer.salesforce.com/docs/industries/life-sciences-dev-guide/guide/sforce-api-objects-digitalsignaturerequest.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6ac8e0a58c53ca4826e0cbcf602556e98acb431458bbbdd36c164e96b3e5b5c0
products:
  - Life Sciences
---

# DigitalSignatureRequest

Reserved for future use.


## Fields

### ChannelType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Nillable, Restricted picklist, Sort, Update
- **Description**: The channel via which the request was sent.
- **Possible values**:

  - `Email`

### ContextRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The context record associated with this request.

  This field is a polymorphic relationship field.

- **Relationship Name**: ContextRecord
- **Refers To**: Inquiry, Visit

### ContextType

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The type of request.
- **Possible values**:

  - `Consent`
  - `Inquiry`
  - `Visit`

### ExpirationDate

- **Type**: dateTime
- **Properties**: Create, Filter, Nillable, Sort, Update
- **Description**: The date on which the request expires.

### RecipientRecordId

- **Type**: reference
- **Properties**: Create, Filter, Group, Nillable, Sort, Update
- **Description**: The recipient that the request is sent to.

  This field is a polymorphic relationship field.

- **Relationship Name**: RecipientRecord
- **Refers To**: Account, Contact

### RequestInformation

- **Type**: textarea
- **Properties**: Create, Nillable, Update
- **Description**: The details of the request.

### Status

- **Type**: picklist
- **Properties**: Create, Filter, Group, Restricted picklist, Sort, Update
- **Description**: The status of the request.
- **Possible values**:

  - `Canceled`
  - `Declined`
  - `Sent`
  - `Submitted`
  - `Viewed`

