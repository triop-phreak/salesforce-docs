---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: caed744d01716fbd973955deee7ffac85302d8a7739bb78df2eddcb3645f37b2
title: Recommend a Package Version to Your Subscribers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/260-0-0/rn_packaging_recommended_version.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_packaging_recommended_version.htm&release=260&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5982208770b6a503638bfbff58f3842d47ef8eb9527f13ea493a931e5c3f7067
description: You can now encourage your subscribers to upgrade to a specific version of a package by setting a recommended version. When you set a package version as the recommended version, your subscribers see an Upgrade to Recommended Version option on the Installed Packages page in their org. Only released package versions can be the recommended version.
products:
  - Cross Cloud Packages Solutions
release: "260"
---
# Recommend a Package Version to Your Subscribers

You can now encourage your subscribers to upgrade to a specific version of a package by setting a recommended version. When you set a package version as the recommended version, your subscribers see an **Upgrade to Recommended Version** option on the Installed Packages page in their org. Only released package versions can be the recommended version.

**Where:** This change applies to second-generation managed packaging.

**How:** Promote a package version to the released state. Run the `sf package update` CLI command and specify the version in the `--recommended-version-id` flag. If a subscriber has a package version installed in their org that’s lower than the version you set for the `--recommended-version-id` flag, the subscriber sees the **Upgrade to Recommended Version** option on the Installed Packages page.

![The Upgrade to Recommended Version link on a subscriber's Installed Packages page.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-salesforce_release_notes-260-0-0-production-enus/ba62a63b-6cd1-440e-8d24-e867afab0363/salesforce_release_notes/images/rn_packaging_recommended_version.png)

#### See Also

- [_Second-Generation Managed Packaging Developer Guide_: Recommend a Specific Package Version to Your Subscribers](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/sfdx_dev_dev2gp_recommended_version.htm)