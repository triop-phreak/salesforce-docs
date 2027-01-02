---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: c641210e0773ce0b5031c61cb7991e1f28e4f132a078c601b763aa037a386204
title: Maintaining User References
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/using/meta-user-references.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-user-references.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1c8a95bdc71ec86a62f9ed5314f52dfa4d3a3cabdc9049211a13dd636a1a0456
products:
  - Salesforce Platform
---

# Maintaining User References

User fields are preserved during a metadata deployment.

When a component in your deployment refers to a specific user, such as a recipient of a workflow email notification or a dashboard running user, then Salesforce attempts to locate a matching user in the destination organization by comparing usernames during the deployment.

For example, when you copy data to a sandbox, the fields containing usernames from the production organization are altered to include the sandbox name. In a sandbox named `test`, the username `user@acme.com` becomes `user@acme.com.test`. When you deploy the metadata in the sandbox to another organization, the `test` in the username is ignored.

For user references in deployments, Salesforce performs the following sequence:

1.  Salesforce compares usernames in the source environment to the destination environment and adapts the organization domain name.
2.  If two or more usernames match, Salesforce lists the matching names and requests one of the users in the source environment be renamed.
3.  If a username in the source environment doesn’t exist in the destination environment, Salesforce displays an error, and the deployment stops until the usernames are removed or resolved to users in the destination environment.
