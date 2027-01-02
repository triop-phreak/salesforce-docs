---
schema_version: "1"
llms_txt: https://docs.salesforce.com/mulesoft/llms.txt
id: 6b71d4e74cb2709782dc13047101641c89d25b8233ce8465e6e074d3e157c831
title: Mule SDK Development Best Practices
collection: mulesoft
version: current
locale: en-us
portal_url: https://docs.salesforce.com/mulesoft/current/en-us/mule-sdk/latest/best-practices.md
canonical_url: https://docs.mulesoft.com/mule-sdk/latest/best-practices
source_site: docs.mulesoft.com
content_type: documentation
content_hash: 262740ee7837cff3f715619083acc69e1d3c30f93a988cf4875a95d5e501a321
description: MuleSoft Documentation Site
products:
  - Mule SDK
release: "1.13"
latest: true
---
---
product: Mule SDK
version: 1.13
is-latest-version: true
---

# Mule SDK Development Best Practices

> For the full documentation index, see: https://docs.mulesoft.com/llms.txt

The purpose of this documentation is to provide users of the Mule SDK with best practices for
building modules and connectors in a way that makes the best use of Mule runtime engine (Mule)
functionality and is consistent with MuleSoft’s UX and quality guidelines.

## Terminology

This documentation uses these special terms:

Connector

A module that establishes connections to an external system. A connector is a module.

Large String

A String larger than 4 KB in size.

Module

A plugin built through the Mule SDK that extends the functionality of Mule 4.

Mule language

The XML-based domain-specific language (DSL) used to write Mule applications and through which a
module is used inside an operation.

Must

The word "must" denotes a hard rule. This means that to be considered compliant with best practices,
a module has to comply with all the practices described with this term.

Should

This word "should" denotes a rule that, although recommended, could be skipped in certain cases and
the module would still be compliant with best practices.

Target system

The resource that a connector accesses.

User

This refers not to the user of the Mule SDK (the one coding the module), but to the end user who
consumes the module that a developer produces. All best practices are ultimately aimed at improving
the end user’s experience.

## MuleSoft Coding Practices

Using the SDK to create a new module or connector **should not** be approached as simply wrapping an
API, library, or piece of functionality into a component that Mule can understand.

Instead, the problem **should** be approached as “extending a programming language called Mule.”

If you were to create a new library for the C programming language or your own Java framework, you
would design library APIs, syntax, and semantics so that a C or Java developer consuming that
library finds it consistent and compliant with all the rules and guidelines inherent to that
ecosystem. Failing to do so results in unhappy consumers with unmet expectations for consistency and
clarity.

The same applies to a custom Mule module or connector, which needs to be approached not as just
creating a Mule bridge, but as an extension to the Mule language that provides additional
functionality in a consistent, usable, and organic way.

## See Also

- [Salesforce Help](https://help.salesforce.com)
