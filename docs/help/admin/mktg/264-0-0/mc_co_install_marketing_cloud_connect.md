---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 70209f48cdc6f2333bfb4be8f660fa5c21c8367b1132a36caa5c2d0a8a9b1192
title: Install the Marketing Cloud Connect Managed Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_co_install_marketing_cloud_connect.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_co_install_marketing_cloud_connect.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a71d8ec69a932e468c415330951c90ec07bb3c6f74c54918880fb08f37ad024
description: Install the Marketing Cloud Connect for Marketing Cloud Engagement managed package in your account.
products:
  - Marketing
  - Cross Cloud
release: "264"
---
# Install the Marketing Cloud Connect Managed Package

Install the Marketing Cloud Connect for Marketing Cloud Engagement managed package in your account.

To ensure that the managed package installs correctly, enable Custom Platform Events in your org.

If you’re upgrading Marketing Cloud Connect, [review these considerations](https://help.salesforce.com/s/articleView?id=mktg.mc_co_upgrade_to_the_latest_features.htm&release=264.0.0&type=5 "To make sure that you have the most recent features and bug fixes before each release, we automatically update the managed package in your production org to the previously released version. In addition, your non-production org is upgraded to the newest version when the managed package is released. This process provides you with a full release cycle to test the new package before we auto-update your production org.") before installing the latest managed package.

1. Install the managed package for your account.
    
    - For Production accounts, [install this package](https://sfdc.co/MCC).
    - For Sandbox accounts, [install this package](https://sfdc.co/MCCSandbox).
2. Select which users to install the package for.
3. Click **Install**.
4. If prompted, grant access to third-party websites.
5. Click **Continue**.

#### See Also

- [Graded Browser Support](https://help.salesforce.com/s/articleView?id=mktg.mc_overview_graded_browser_support.htm&language=en_US)
- [Known Issue - Limit of 50 Triggered Send Executions](https://help.salesforce.com/s/issues)