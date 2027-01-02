---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: ed6ca7a8199092268c9c121132d52e715b918dde2ebda01aec581f59505afb41
title: CandidateWithMatchingSkills Class
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/public-sector-dev/guides/psc-api/apex-reference/ns-trm/candidatewithmatchingskills/apex-class-trm-candidatewithmatchingskills.md
canonical_url: https://developer.salesforce.com/docs/industries/public-sector-dev/guide/apex-class-trm-candidatewithmatchingskills.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0b7b6518a4da1fc1d11a7446bbecf1d5bf22d18bdf8e06ece1590bad508175e9
products:
  - Public Sector
---

# CandidateWithMatchingSkills Class

Represents a candidate and the skills that match a recruitment posting.

## Namespace

[trm](https://developer.salesforce.com/docs/industries/public-sector-dev/apex-namespace-trm.md)

## Special Access Rules

This class is available in orgs that have the Talent Recruitment Management Specialist Add-on and to users with the **Talent Recruitment Management Specialist Access** permission set.

- **[CandidateWithMatchingSkills Constructors](#candidatewithmatchingskills-constructors)**

- **[CandidateWithMatchingSkills Properties](#candidatewithmatchingskills-properties)**

## CandidateWithMatchingSkills Constructors

The following are constructors for `CandidateWithMatchingSkills`.

- **[CandidateWithMatchingSkills()](#candidatewithmatchingskills)**

  Creates an instance of the `trm.CandidateWithMatchingSkills` class.

- **[CandidateWithMatchingSkills(candidateName, candidateAccountId, countOfRequiredSkills, matchingSkills)](#candidatewithmatchingskillscandidatename-candidateaccountid-countofrequiredskills-matchingskills)**

  Creates an instance of the `trm.CandidateWithMatchingSkills` class using the specified values.

### `CandidateWithMatchingSkills()`

Creates an instance of the `trm.CandidateWithMatchingSkills` class.

#### Signature

`public CandidateWithMatchingSkills()`


### `CandidateWithMatchingSkills(candidateName, candidateAccountId, countOfRequiredSkills, matchingSkills)`

Creates an instance of the `trm.CandidateWithMatchingSkills` class using the specified values.

#### Signature

`public CandidateWithMatchingSkills(String candidateName, String candidateAccountId, Integer countOfRequiredSkills, List<String> matchingSkills)`


#### Parameters

- _candidateName_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    The name of the candidate.

- _candidateAccountId_

  - : Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

    The ID of the person account for the candidate.

- _countOfRequiredSkills_

  - : Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)

    The number of skills required by the recruitment posting.

- _matchingSkills_

  - : Type: List\<String>

    The skills the candidate has that match the posting.

## CandidateWithMatchingSkills Properties

The following are properties for `CandidateWithMatchingSkills`.

- **[candidateAccountId](#candidateaccountid)**

  The ID of the person account for the candidate.

- **[candidateName](#candidatename)**

  The name of the candidate.

- **[countOfMatchedSkills](#countofmatchedskills)**

  The number of required posting skills that the candidate has.

- **[countOfRequiredSkills](#countofrequiredskills)**

  The number of skills required by the recruitment posting.

- **[matchingSkills](#matchingskills)**

  The skills the candidate has that match the recruitment posting.

### `candidateAccountId`

The ID of the person account for the candidate.

#### Signature

`public String candidateAccountId {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `candidateName`

The name of the candidate.

#### Signature

`public String candidateName {get; set;}`


#### Property Value

Type: [String](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_string.htm)

### `countOfMatchedSkills`

The number of required posting skills that the candidate has.

#### Signature

`public Integer countOfMatchedSkills {get; set;}`


#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)

### `countOfRequiredSkills`

The number of skills required by the recruitment posting.

#### Signature

`public Integer countOfRequiredSkills {get; set;}`


#### Property Value

Type: [Integer](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_integer.htm)

### `matchingSkills`

The skills the candidate has that match the recruitment posting.

#### Signature

`public List<String> matchingSkills {get; set;}`


#### Property Value

Type: List\<String>
