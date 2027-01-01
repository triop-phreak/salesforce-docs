---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 77cb4ce5cf0b907da4c09871722ddd3c9272a4871b725f7b2029700985e5be1a
title: Keep Knowledge Article Images Private After You Archive or Restrict an Article
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/264-0-0/rn_service_knowledge_image_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_service_knowledge_image_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1ff29e6ae91585964ed4aec3dde24977f050ecc190f1646ae4896345f5a270c9
description: Salesforce now checks the status and public visibility of a Knowledge article version before it serves any image embedded in the article. Previously, an image stayed reachable at its direct URL for guest and unauthenticated visitors even after you archived the article version or made the article internal only, which inadvertently exposed content intended for retirement.
products:
  - Cross Cloud
release: "264"
---
# Keep Knowledge Article Images Private After You Archive or Restrict an Article

Salesforce now checks the status and public visibility of a Knowledge article version before it serves any image embedded in the article. Previously, an image stayed reachable at its direct URL for guest and unauthenticated visitors even after you archived the article version or made the article internal only, which inadvertently exposed content intended for retirement.

**Where:** This change applies to Lightning Experience in Essentials, Professional, Enterprise, Performance, Unlimited, and Developer editions with Salesforce Knowledge enabled.

**Why:** Salesforce stores rich text content separately for each version of a Knowledge article. An image URL points to the specific article version that the image belongs to. Archiving an article version or clearing its public visibility changes the status of the version, but leaves the stored image data in place.

Now, an image request from an unauthenticated user succeeds only when the referenced article version is online and visible in your public knowledge base. The image data can remain present for a few days as caching occurs, but rich text content is no longer presented to unauthenticated users.