---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6ef9d27489accb0baf0e6b6d63b03f6c33a14366d3b8de660d6b070880525f08
title: NetworkEmailTmplAllowlist
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/object-reference/references/v69.0/standard-objects/object-networkemailtmplallowlist.md
canonical_url: https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-networkemailtmplallowlist.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: e15694495e333fcac9d6898beae57b195527d5f63575d9f26c1d705fa1c12615
products:
  - Salesforce Platform
---
# NetworkEmailTmplAllowlist

Represents an allowlist for the one-time password (OTP) email templates that are sent to end users during the Headless Registration Flow, the Headless Passwordless Login Flow, and the Headless Forgot Password Flow.

## Version

Introduced in API version 60.0.

## Supported Calls

`create()`, `delete()`, `describeSObjects()`, `query()`, `retrieve()`, `update()`, `upsert()`

## Fields

### EmailTemplateId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The IDs of the allowlisted email templates that can be sent to users during the headless authorization flows for registration, passwordless login, and forgot password. You can list multiple template IDs. When your app sends its initial request to Headless Registration API or Headless Passwordless Login API, the `emailtemplate` parameter can include only an email template ID from the allowlist. For Headless Forgot Password API, it works the same way, but only if email template allowlisting is enabled.

This field is a relationship field.
- **Relationship name:** EmailTemplate
- **Relationship type:** relationship
- **Refers to:** [EmailTemplate](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-emailtemplate.html)

### NetworkId

- **Type:** reference
- **Properties:** Create, Filter, Group, Sort, Update
- **Description:** The ID of the Experience Cloud site for which the allowlist is being configured.

This field is a relationship field.
- **Relationship name:** Network
- **Relationship type:** relationship
- **Refers to:** [Network](https://developer.salesforce.com/docs/platform/object-reference/references/standard-objects/object-network.html)

