---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e7dfc72be3f23e0e0fc5e8720462ee623fd96a047f8da4f0597701567f50ad6b
title: AccountSkillPair Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/ns-trm/accountskillpair/apex-class-trm-accountskillpair.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-class-trm-accountskillpair.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e5001beb4304aa51e0236ae6446786559605d06db1895a77b667c3f62bb06c74
products:
  - Public Sector
---

# AccountSkillPair Class

Represents a person account and a related skill used to match candidates to recruitment postings.

## Namespace

[trm](https://developer.salesforce.com/docs/industries/public-sector-dev/apex-namespace-trm.md)

## Special Access Rules

This class is available in orgs that have the Talent Recruitment Management Specialist Add-on and to users with the **Talent Recruitment Management Specialist Access** permission set.

- **[AccountSkillPair Constructors](#accountskillpair-constructors)**

- **[AccountSkillPair Properties](#accountskillpair-properties)**

## AccountSkillPair Constructors

The following are constructors for `AccountSkillPair`.

- **[AccountSkillPair()](#accountskillpair)**

  Creates an instance of the `trm.AccountSkillPair` class.

- **[AccountSkillPair(accountId, skillId)](#accountskillpairaccountid-skillid)**

  Creates an instance of the `trm.AccountSkillPair` class using the specified values.

### `AccountSkillPair()`

Creates an instance of the `trm.AccountSkillPair` class.

#### Signature

`public AccountSkillPair()`


### `AccountSkillPair(accountId, skillId)`

Creates an instance of the `trm.AccountSkillPair` class using the specified values.

#### Signature

`public AccountSkillPair(String accountId, String skillId)`


#### Parameters

- _accountId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    The ID of the person account for the candidate.

- _skillId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    The ID of the skill associated with the candidate.

## AccountSkillPair Properties

The following are properties for `AccountSkillPair`.

- **[accountId](#accountid)**

  The ID of the person account for the candidate.

- **[skillId](#skillid)**

  The ID of the skill associated with the candidate.

### `accountId`

The ID of the person account for the candidate.

#### Signature

`public String accountId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `skillId`

The ID of the skill associated with the candidate.

#### Signature

`public String skillId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)
