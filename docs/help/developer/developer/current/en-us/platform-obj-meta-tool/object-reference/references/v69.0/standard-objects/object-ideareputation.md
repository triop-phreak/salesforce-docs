---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 3371d9f85583e9ff0df00d60397c88b1f082ddc393fee41ca98a9c8021f64057
title: IdeaReputation
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-ideareputation.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-ideareputation.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1b2fdd6230e971da9bb85891fbdd9e1aca3ed46becbb28216933e37d41274503
products:
  - Salesforce Platform
---
# IdeaReputation

Represents a collection of statistics and scores derived from a user’s activity within an Ideas zone or internal organization.

## Version

Introduced in API version 28.0.

## Supported Calls

`query()`, `retrieve()`

## Fields

### CommentCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of comments a user has created in a zone or the internal organization. This number excludes comments the user creates on his or her own idea.

### CommentLikesReceivedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Introduced:** API version 29.0

### CommentsReceivedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of comments a user has received in a zone or the internal organization.

### ContextId

- **Type:** reference
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The ID of the zone or internal organization.

### DownVotesGivenCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of down votes a user has given in a zone or the internal organization.

### DownVotesReceivedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of down votes a user has received in a zone or the internal organization.

### IdeaCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of ideas a user has created in a zone or the internal organization.

### ReputationLevel

- **Type:** string
- **Properties:** Group, Nillable
- **Description:** The reputation level that a user has achieved based on their score in a zone or within an organization.

### Score

- **Type:** double
- **Properties:** Filter, Nillable, Sort
- **Description:** The total score of a user’s activity within a zone or within an organization.

### UpVotesGivenCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of up votes a user has given in a zone or the internal organization. This number doesn’t include the default vote the system applies when the user creates the idea.

### UpVotesReceivedCount

- **Type:** int
- **Properties:** Filter, Group, Nillable, Sort
- **Description:** The number of up votes a user has received in a zone or the internal organization.

### UserId

- **Type:** reference
- **Properties:** Filter, Group, Sort
- **Description:** The user ID associated with the reputation.

## Usage

Use to query a user’s reputation within a zone.

