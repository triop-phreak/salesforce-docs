---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: e59c24907a1b2d131d0f9f54aca781eacd563fba58589a8a77c1ce5a52e0e94a
title: MatchOptions
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform/api-soap/guides/api/utils/sforce-api-calls-matchoptions.md
canonical_url: https://developer.salesforce.com/docs/platform/api/guide/sforce-api-calls-matchoptions.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: bc60b59efd8735abc7497c4144da618cb872e75cba620dddaa0301663690f824
products:
  - Salesforce Platform
---

# MatchOptions

Represents a type to be used with a match operation. It describes options to be used during the match operation. This type can be used only with the Standard Matching Rule for Leads on Accounts.

This type is available in API versions 42.0 and later, in **Professional**, **Enterprise**, **Performance**, and **Unlimited** Editions with **Pardot Pro** or **Pardot Ultimate** Edition.

## Fields

### `Fields`

**Type:** string

**Description:** Comma-separated list of fields to be used in the match operation by the specified rule.

### `MatchEngine`

**Type:** string

**Description:** Match engine (exact or fuzzy) to be used in the match operation.

### `Rule`

**Type:** string

**Description:** Developer name of the MatchingRule to be used in the match operation.

### `SobjectType`

**Type:** string

**Description:** Type of object to evaluate for matches.
