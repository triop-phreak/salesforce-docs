---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b1c5fe6a7fe1db012d0d886ed3f3998e7e79e2c65c02d33532d1cf2c325de61a
title: Push Updated Licenses to Sandbox Orgs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/overview_licenses_and_sandbox.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.overview_licenses_and_sandbox.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5ec68462065ed7a54496d4c9adfd7e7bf9aaf74e6f5a16ce257ca79cd43302c0
description: As your organization’s needs change, your licensing needs evolve. When you update licenses, you want your production and sandbox orgs to be in sync. Often you can refresh your sandbox to ensure that its licensing information matches your production org’s. Or, to ensure that your sandbox orgs receive updated license information, you can use the Match Production Licenses to Sandbox tool.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Push Updated Licenses to Sandbox Orgs

As your organization’s needs change, your licensing needs evolve. When you update licenses, you want your production and sandbox orgs to be in sync. Often you can refresh your sandbox to ensure that its licensing information matches your production org’s. Or, to ensure that your sandbox orgs receive updated license information, you can use the Match Production Licenses to Sandbox tool.

When you use the Match Production Licenses to Sandbox tool, all provisioned changes are matched in the production org.

To match licenses to a sandbox org, make sure that the status of the related production org is active. Then log in to your sandbox. From Setup, go to Company Information, and select **Match Production Licenses**.

![Warning](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_warning.png)

Warning If the sandbox’s related production environment is in trial or demo status, do not use the matching tool. Using the tool with a trial or demo org can result in destructive changes. If you’re unsure whether the sandbox’s production org is in active status, log a case with Salesforce Customer Support. They can confirm your org’s status before you use the tool.