---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: d75fe4d11de7235ec4c8d244ebe08d5a833b578f564fb6aac3409ce2418085c1
title: Known Issues and FAQ
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/codebuilder/guides/files/get-started/codebuilder-known-issues.md
canonical_url: https://developer.salesforce.com/docs/platform/code-builder/guide/codebuilder-known-issues.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 3107af7fc5ea75bcc4f70f8fe33da654217d9a740471ba0559cdf1ec33ac692c
products:
  - Agentforce
---
# Known Issues and FAQ

## Known Issues

For a list of known issues, see [Known Gaps and Issues](https://github.com/forcedotcom/code-builder-feedback/wiki/Known-Gaps-and-Issues) on GitHub.

If you notice any other issues, or want to provide other types of feedback, such as a feature request, file an issue in our [GitHub feedback repo](https://github.com/forcedotcom/code-builder-feedback/issues). We want to understand what features and enhancements are important to you.

## Frequently Asked Questions

**How is my data handled in Agentforce Vibes IDE?**

**Dedicated instance**: Each user gets their own isolated Agentforce Vibes IDE instance (like a personal computer) in an AWS region.

**Encryption**: All data is encrypted at rest and in transit. Only the user can access their instance.

**Data location**: Anything you bring into Agentforce Vibes IDE (org data, cloned repos, or code you write) stays in that instance on AWS. It’s never copied, moved, or altered by Salesforce.

**Deletion**:

**warning:** Starting from 10 December 2026, production and sandbox instances, and their data are permanently deleted after 15 days of inactivity. To avoid losing important data, make sure that you store your data in source control.

- If you reset your instance, all data is immediately destroyed.

- If your instance is inactive for 30 days, it’s also deleted along with all stored data.

## See also

[Agentforce Vibes Extension FAQ](https://developer.salesforce.com/docs/platform/einstein-for-devs/guide/einstein-faq.html)
