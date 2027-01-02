---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 6f1e72fb76c37086d243789e73b497fd38fa935790d72a35b2312667eddd3777
title: Does a Retrieve Job Have a Status of Pending?
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/using/meta-deploy-concurrent-retrieve.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-deploy-concurrent-retrieve.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 76b8dacbce7e6c8e27bb1bc362717438919326138cf447a7bd48f2c352059b7f
products:
  - Salesforce Platform
---

# Does a Retrieve Job Have a Status of Pending?

If you initiate several concurrent retrieve operations for a single org, Metadata API automatically puts some of those jobs in a queue, if that becomes necessary for service protection. If a retrieve job has a status of `Pending`, it’s in the queue. When one of the active retrieve jobs completes, Metadata API takes a pending job from the queue and activates it. If a retrieve job has a status of `InProgress`, it’s active. The process repeats until the job queue is cleared.

For more information, see "Metadata Limits" in the _Salesforce Developer Limits and Allocations Quick Reference_.
