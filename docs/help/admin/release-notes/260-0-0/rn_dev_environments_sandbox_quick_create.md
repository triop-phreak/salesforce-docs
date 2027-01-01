---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6b584b405a84dca2e253a2f7e6933f4d36040fc51682abe6581d1d485f4e442b
title: Create Full Sandboxes for Large Production Orgs Faster with Quick Create
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_dev_environments_sandbox_quick_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_dev_environments_sandbox_quick_create.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 10c3568042fe230990e03156419bfe9b64a9d8d709223c419bda72c5b13ec4ef
description: The Quick Create technology is now available for production orgs larger than 1 TB that are hosted on Hyperforce instances. While performance varies by org, most customers see processing times two to three times faster with Quick Create than the legacy method. With this capability, you can focus more time on developing and testing solutions, and less time waiting for sandboxes to build. Previously, the Quick Create technology was available only for production orgs up to 1 TB.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Create Full Sandboxes for Large Production Orgs Faster with Quick Create

The Quick Create technology is now available for production orgs larger than 1 TB that are hosted on Hyperforce instances. While performance varies by org, most customers see processing times two to three times faster with Quick Create than the legacy method. With this capability, you can focus more time on developing and testing solutions, and less time waiting for sandboxes to build. Previously, the Quick Create technology was available only for production orgs up to 1 TB.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/images/icon_important.png)

Important If you’re creating a Full sandbox from a production org hosted on a Hyperforce instance, your sandbox is created using the Quick Create technology by default. However, because of resource limitations within the shared infrastructure, sandbox creation on Hyperforce instances can sometimes fall back to the legacy method, rather than the faster Quick Create method.

**Where:** This change applies to new Full sandbox requests for production orgs on Hyperforce instances, excluding Gov Cloud.

**When:** Quick Create is available to production orgs on Hyperforce instances starting in January 2026.

**Who:** To create or refresh a Full sandbox, you need the Manage Sandbox user permission.

**How:** Quick Create is automatically enabled for all new Full sandbox requests that meet hosting requirements.

#### See Also

- [_Salesforce Help_: Create a Sandbox](https://help.salesforce.com/s/articleView?id=platform.data_sandbox_create.htm&language=en_US)