---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 626526b4b83195c27030b269c9ae4c59fd9b4cc48083903cbc6667dc2f510357
title: Commands and Topics
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfcliplugin/guides/design/topics.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-cli-plugin/guide/topics.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: acb0b070a6c1933ca0168f8420cdad43c441e1cb78aa953ef648c81b0d3338cf
products:
  - Salesforce Platform
---
# Commands and Topics

The standard grammatical structure for an `sf` command is:

`<topic> <action> <resource | sub-action> [flags]`

Each of these taxonomic elements has its own rules, but in all cases, the most important rule is that the command structure feels consistent. If necessary, break other rules to achieve the goal of consistency.

The top-level topic is a collection or “bucket” of commands within Salesforce CLI. Topics are **nouns** that focus on a single Salesforce product, concept, or feature. We recommend you use the most specific noun possible to cover the anticipated scope of your plugin, although it's not required.

Command examples:

- `sf org login web --set-default-dev-hub`
- `sf apex generate class --name MyClass --output-dir force-app/main/default/classes`
- `sf project deploy start --metadata ApexClass`

## Topic Guidelines

- Topics are Nouns.
- Be specific. Topic name should be unique and concise. Topics are often a company or product name.
- Avoid acronyms unless they're commonly known industry-standard terms.
- Hyphenate the topic (no camel case or spaces).
- Use the singular version of the topic as the default when possible.
  - If you need or want both singular and plural topics, add the plural as an alias.
- Topic and command names are lowercase.

## Good Topic Examples

- `apex` [Salesforce Feature]
- `lightning` [Salesforce Feature]
- `org` [Salesforce Feature and common Salesforce term]
- `project` [Salesforce Feature and common Salesforce term]
- `slack` [Salesforce Product]
- `heroku` [Salesforce Product]

## Example of an Exception to Our Topic Guidelines

- `cmdt` [Salesforce Feature]
  - cmdt is an exception, because while it's not an industry-standard acronym, the Salesforce Community recognizes it as an acronym for Custom Metadata Type.

## Bad Topic Examples

- `tsm` (Tableau Service Manager)
  - : tsm is not an non-industry standard acronym. It doesn't rise to the level of a Salesforce Community recognized term or acronym so as to be an exception.
- `analytics`
  - : Analytics is too generic and will overlap with other analytics services on the Salesforce platform. A better example is `crm-analytics`, which specific.
- `scanner`
  - : “Scan” refers to a broad set of actions in the software industry and isn't specific enough for a top-level command topic. A better example is `code-analyzer` which references the Salesforce product name.
