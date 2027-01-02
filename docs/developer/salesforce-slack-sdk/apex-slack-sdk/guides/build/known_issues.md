---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 9e85b544febe092e1bbda5f731989549badc694f23471151797b170b2bffb951
title: Considerations and Limitations
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforce-slack-sdk/apex-slack-sdk/guides/build/known_issues.md
canonical_url: https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/guide/known_issues.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 2e32e3eddcf780638dafbe0e27d0a288d60e6950fa615f184ed3a33af888ec07
products:
  - Slack
---
# Considerations and Limitations

Apex SDK for Slack (Beta) was introduced in Winter '22 and has a number of limitations. These features aren't supported.

- Admin client access
- API Only users can't access the Salesforce UI
  - The Slack integration requires access to the UI in order to connect your Salesforce account. As a result, API only users can't connect to Slack.
- Enterprise installs
- Events for workflows
- Events for Real Time Messaging (RTM) API
- Field-level validation (only validation via input type is supported)
- Localization (see [localization limitations](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/localization.md))
- Private metadata on views
- Rich text fields (not formatted in Slack)
- Scope limitations during installation (see [scope limitations](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/guide/scopes.md))
- System-provided actions or data providers
- Web API methods (only methods discussed in [Apex](https://developer.salesforce.com/docs/platform/salesforce-slack-sdk/apex_ref/apex_ref.md) are supported)
  - `chat.unfurl`
  - `admin.*`
  - `files.remote.*`
  - `workflows.*`

We welcome your feedback and comments at the [Apex SDK for Slack (Beta) Trailblazer Community Group](https://trailhead.salesforce.com/trailblazer-community/groups/0F94S000000kGtASAU?tab=discussion).
