---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6c02caa8e2cc266874450a222444b7eed6309b48c33a0cc36966d06b5301ee76
title: Find the Release Version
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_find_the_release_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_find_the_release_version.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ec9372240d6b287159eb1c752d06a7ecbca59b9cb7c5c6de041d6dae94a02d24
description: Identify the current version and originally installed version of Education Data Architecture (EDA).
products:
  - Education
release: "264"
---
# Find the Release Version

Identify the current version and originally installed version of Education Data Architecture (EDA).

- **[Which Version Am I Using?](https://help.salesforce.com/s/articleView?id=sfdo.eda_find_the_release_version.htm&release=264.0.0&type=5)**  
    Identify the version of the Education Data Architecture managed package in your org.
- **[Which Version Was Originally Installed?](https://help.salesforce.com/s/articleView?id=sfdo.eda_find_the_release_version.htm&release=264.0.0&type=5)**  
    Some new features require additional setup if you installed the product prior to a certain version or date. To figure out which version you started with, look in the Release Announcements group for the date of the major release announcement corresponding to your original installation date.

## Which Version Am I Using?

Identify the version of the Education Data Architecture managed package in your org.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/setup.png), then click **Setup**.
2. Enter Installed Packages in the Quick Find box, then click **Installed Packages**.
3. Find the Education Data Architecture package, then look at the **Version Number**.

## Which Version Was Originally Installed?

Some new features require additional setup if you installed the product prior to a certain version or date. To figure out which version you started with, look in the Release Announcements group for the date of the major release announcement corresponding to your original installation date.

1. Click ![Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/setup.png), then click **Setup**.
2. Enter Installed Packages in the Quick Find box, then click **Installed Packages.**
3. Click the **Education Data Architecture** package name.
4. On the package detail page, look in the Installed By field (1) for the date the package was first installed.
    
    ![Package details, first installed version and last installed date](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/eda-pkg-details.jpg)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png)
    
    Note Don't rely on the number in First Installed Version (2), which isn't necessarily correct.
5. Navigate to the [EDA Release Announcements](https://trailhead.salesforce.com/trailblazer-community/groups/0F94S000000kHOcSAM?tab=discussion&sort=LAST_MODIFIED_DATE_DESC) group.
6. Make sure the posts are sorted by Latest Posts instead of Most Recent Activity.
7. Scroll through the posts to find the version that was released closest to (but not after) your installation date, which is your first installed version.
    
    ![Most recent product release by date](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/eda-release-details.jpg)