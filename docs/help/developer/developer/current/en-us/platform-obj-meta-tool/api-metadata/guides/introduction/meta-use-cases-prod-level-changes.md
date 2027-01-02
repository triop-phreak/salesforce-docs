---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 7e88d760c0ad388f8acfc1bfb671938bd68af7e4a74b133a39f4a981c69f6842
title: Move Metadata for Production-Level Changes
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/platform-obj-meta-tool/api-metadata/guides/introduction/meta-use-cases-prod-level-changes.md
canonical_url: https://developer.salesforce.com/docs/platform/api-metadata/guide/meta-use-cases-prod-level-changes.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 1ea6bda5342f87ed4f57767a22de9739f8b561bfa8a35cee9b620e2d52a510fa
products:
  - Salesforce Platform
---

# Move Metadata for Production-Level Changes

Use Metadata API to move metadata during large changes, such as merging or splitting Salesforce orgs.

To split an org, first retrieve the metadata to be moved. Then, use a deploy call to push those configurations to the new org. Similarly, to merge two orgs, retrieve existing metadata from one org. Next, use a deploy call to migrate metadata from one org to another.

**See Also**

- [retrieve()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-retrieve.html)
- [deploy()](https://developer.salesforce.com/docs/platform/api-metadata/references/file-based-calls/meta-deploy.html)
