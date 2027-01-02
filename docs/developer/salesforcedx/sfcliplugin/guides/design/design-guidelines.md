---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6d56fa1d7b98ab6c4d8785a58f989312fa3ddb99b37452722cc1bc2766d3fc44
title: Design Principles and Guidelines
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfcliplugin/guides/design/design-guidelines.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-plugin/guide/design-guidelines.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 47f49053505275d3ff2fff39ca6761c507f55851be7c673b30b5dba29ffbdf28
products:
  - Salesforce Platform
---
# Design Principles and Guidelines

This document outlines the high-level design principles and guidelines for Salesforce CLI. The goal is to help you create a consistent, approachable, opinionated, and human-readable CLI in keeping with our Salesforce Developer Tools Principles.

Interactions with our CLI commands “just make sense.” In time, your understanding of each design pattern lets you to code new commands without visiting this documentation. And because of the consistent patterns, you code your plugin with confidence.

We recommend that all plugins follow our core plugin style guidelines. If you want to bundle your plugin with the core Salesforce CLI, then you're required to follow our guidelines. The reason is so our users aren't required to learn a new naming system each time they use the commands in a new plugin. This document provides guidance about command and flag names, command structure best practices, and more.

## General Guidelines

Core Salesforce CLI commands follow these general guidelines. This guide discusses specific naming guidelines for topics, commands, and flags in their own sections.

### Be Consistent

- Use the common language around Salesforce software development that we've developed. Using these consistent terms helps lower the bar to software development.
- Use industry-standard terms and concepts, which unify developers everywhere.

### Use Predictable, Human-Understandable, and Memorable Names

- The user shouldn't be required to search Reddit to understand what an action or resource is.

### Prefer the Human

- Commands must be humanly comprehensible. The general user must understand what happens just by reading the command.
- Although it's important to consider the many scripts that use CLI commands, we've chosen to prefer the developer and their work flows first.
- Consider all users and their roles: Salesforce admins or developers, ISV partners, subscribers, or even general DevOps users with no Salesforce experience.

### Be Descriptive

- Command and flag names must provide insight into their functionality or intent.
- Names must be expressive and identifying, but also concise.
- Avoid names that are non-industry standard, unique, terse, slang, clever, or “cute.”
- Abbreviate only when necessary (unless it's an industry standard).
