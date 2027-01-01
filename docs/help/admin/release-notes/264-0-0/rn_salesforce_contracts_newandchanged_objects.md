---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1da8754911bc7230985e6b5c8dc5ae377087002cb4d016b3baf73bdd619336ce
title: New and Changed Objects in Document Generation and Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_salesforce_contracts_newandchanged_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_salesforce_contracts_newandchanged_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 34d52b38fdcd7567ec2412db9f1fcf401e20f04d640a5f695ebee2a93d067ab5
description: Do more with these new and changed Document Generation and Contracts objects.
products:
  - Cross Cloud
release: "264"
---
# New and Changed Objects in Document Generation and Contracts

Do more with these new and changed Document Generation and Contracts objects.

## New Objects

Represent the AI-generated risk finding for a contract document risk element

Use the new CntrDocRiskElmntFinding object.

Represent the input for one AI-driven review of a contract document risk element

Use the new CntrDocRiskElmntRvwInpt object.

Represent a bounded text block from a contract document for risk analysis

Use the new CntrDocRiskElement object.

Represent one execution of contract risk analysis for a contract document version

Use the new CntrDocRiskRun object.

Represent the processing record for one contract document risk element in a document risk run

Use the new CntrDocRiskRunItm object.

Represent a set of guidelines used to standardize how a contract is authored, reviewed, and negotiated

Use the new DocumentPlaybook object.

Represent the assignment of a document playbook to a specific object and record type

Use the new DocumentPlaybookAssignment object.

Represent a read-only version of a document playbook

Use the new DocumentPlaybookVersion object.

Represent a token used in document clause content

Use the new DocumentClauseContentToken object.

Represent a clause associated with a quote

Use the new QuoteClause object.

## Changed Objects

Insert a specific clause version during document generation

Use the new ClauseTmplVersionIdentifier field on the DocumentClause object. This identifier always inserts the same clause version, even if a newer active version is published later. The value is auto-populated when the clause is saved and is read-only.

Indicate whether the clause can be added to the relevant Salesforce object

Use the new IsEligibleForTerms field on the DocumentClause object.

Use the system-generated token identifier to insert the latest active version of the clause during document generation

Use the new LatestClauseTmplIdentifier field on the DocumentClause object. The value is auto-populated when the clause is saved and is read-only.

Indicate whether the document template contains tokens in the clause

Use the new HasClauseToken field on the DocumentTemplate object. The default value is false.