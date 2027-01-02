---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: bf18d9a925543948fff776e5479aa0c3603d0fbaf177431343a374f2858bd83c
title: Performance Considerations of Source Tracking
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/salesforcedx/sfdx-dev/guides/sfdx-dev/source-tracking/sfdx-dev-source-tracking-performance-considerations.md
canonical_url: https://developer.salesforce.com/docs/platform/sfdx-dev/guide/sfdx-dev-source-tracking-performance-considerations.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: a11b07d43a9c8ec9ca93296df6ce401b80b2dbe99162c07707d8cdded096689d
products:
  - Salesforce Platform
---

# Performance Considerations of Source Tracking

Source tracking performs extra functions to determine changes to source tracked components, such as running more queries and waiting for the SourceMember Tooling API object to be updated after a deployment. So, some commands can take a little longer to run when working with medium-to-large sized projects. If you’re working with small projects, you don’t notice any slowdown.

A medium-sized project has 30 or more components or 50 or more tests. A project with 25 components and 51 tests is considered medium.

A large-sized project is 600 or more components or 150 or more tests. A project with 610 components and 140 tests is considered large.

If you experience long-running commands, break up your projects into smaller sets of components, and deploy the smaller sets.

You can also opt out of source tracking when you create a scratch org or sandbox by specifying the `--no-track-source` flag of the `org create scratch|sandbox` command. See [Source Tracking](https://developer.salesforce.com/docs/platform/sfdx-dev/scratch-orgs/sfdx-dev-scratch-orgs.md#source-tracking) for use cases.

If creating a scratch org or sandbox for use as a development environment in DevOps Center, don’t disable source tracking.
