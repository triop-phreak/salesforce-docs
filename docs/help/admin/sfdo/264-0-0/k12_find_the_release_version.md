---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c5cd89c0f6d5abed0524b0a289c0c74ba95643db530ae42cb44115f6e2145e57
title: Find the Release Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/k12_find_the_release_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.k12_find_the_release_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cf8f825b547fbf9c57788146c90ed2f1305cbd011c55ceb68a1b7391fe4410f
description: Identify the current version and originally installed version of your app.
products:
  - Education
release: "264"
---
# Find the Release Version

Identify the current version and originally installed version of your app.

- **[Which Version Am I Using?](https://help.salesforce.com/s/articleView?id=sfdo.k12_find_the_release_version.htm&release=264.0.0&type=5)**  
    Identify the version of the K-12 Architecture Kit managed package in your org.
- **[Which Version Was Originally Installed?](https://help.salesforce.com/s/articleView?id=sfdo.k12_find_the_release_version.htm&release=264.0.0&type=5)**  
    Some new features require additional setup if you installed the product prior to a certain version or date. To figure out which version you started with, look in the Release Announcements group for the date of the major release announcement corresponding to your original installation date.

## Which Version Am I Using?

Identify the version of the K-12 Architecture Kit managed package in your org.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/resources-product/images/setup.png), then click **Setup**.
2. Enter Installed Packages in the Quick Find box, then click **Installed Packages**.
3. Find the K-12 Architecture Kit package, then look at the **Version Number**.

## Which Version Was Originally Installed?

Some new features require additional setup if you installed the product prior to a certain version or date. To figure out which version you started with, look in the Release Announcements group for the date of the major release announcement corresponding to your original installation date.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/resources-product/images/setup.png), then click **Setup**.
2. Enter Installed Packages in the Quick Find box, then click **Installed Packages.**
3. Click the **K-12 Architecture Kit** package name.
4. On the package detail page, look in the Installed By field (1) for the date the package was first installed.
    
    ![Package details, first installed version and last installed date](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/resources-product/images/k12-pkgd-details.jpg)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/images/icon_note.png)
    
    Note Don't rely on the number in First Installed Version (2), which isn't necessarily correct.
5. Navigate to the [K-12 Architecture Kit Release Announcements](https://trailhead.salesforce.com/trailblazer-community/groups/0f94s000000khocsam?tab=discussion&sort=last_modified_date_desc) group.
6. Make sure the posts are sorted by Latest Posts instead of Most Recent Activity.
7. Scroll through the posts to find the version that was released closest to (but not after) your installation date, which is your first installed version.
    
    ![Most recent product release by date](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/resources-product/images/k12-release-details.jpg)