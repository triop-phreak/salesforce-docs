---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b119eb3037b859f6976adbb31a897fe95868d007ee658ce459295c3e0596a7e8
title: Set Up New Features and Activate Major Releases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/set_up_new_features_and_activate_major_releases.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.set_up_new_features_and_activate_major_releases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5f1ea9ce221d20f3fd1041e4bfbdc94950a4626ef59211db3331b7d79e57c448
description: Learn how to activate an EDA release for the latest release enhancements and bug fixes.
products:
  - Education
release: "264"
---
# Set Up New Features and Activate Major Releases

Learn how to activate an EDA release for the latest release enhancements and bug fixes.

- **[About EDA Releases and Versions](https://help.salesforce.com/s/articleView?id=sfdo.set_up_new_features_and_activate_major_releases.htm&release=264.0.0&type=5)**  
    We release major new versions of EDA three times a year. In addition, every two weeks we release minor updates (bug fixes and enhancements), with occasional exceptions for holidays and major Salesforce releases.
- **[Activate a Release](https://help.salesforce.com/s/articleView?id=sfdo.set_up_new_features_and_activate_major_releases.htm&release=264.0.0&type=5)**  
    EDA administrators have until the next major release to set up new features and activate the current release.

## About EDA Releases and Versions

We release major new versions of EDA three times a year. In addition, every two weeks we release minor updates (bug fixes and enhancements), with occasional exceptions for holidays and major Salesforce releases.

We use the standard versioning convention in which the number to the left of the dot identifies the major release and the number to the right of the dot identifies the minor release. So for example, 2.x is newer than any version numbered 1.x, and 2.24 is 21 releases newer than 2.3.

See our article, [Keep Up with Salesforce.org Releases](https://help.salesforce.com/s/articleview?id=sfdo.sfdo_keep_up_w_rels.htm) for more information on releases and release dates.

## Activate a Release

EDA administrators have until the next major release to set up new features and activate the current release.

Many new features and enhancements in major releases are behind a release gate. Release gates allow us to upgrade your instance to the most recent version of EDA while keeping selected (gated) functionality from going live in your org. With release gates, your orgs always get the push upgrade, and you can control when you activate the functionality that's behind the gate.

When we push a major release to Sandbox, we activate the current release on all sandboxes that are still on the previous release. See our article, [Keep Up with Salesforce.org Releases](https://help.salesforce.com/s/articleview?id=sfdo.sfdo_keep_up_w_rels.htm) for more information on releases and release dates.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_note.png)

Note Not every release will have gated features. Be sure to read the EDA release card in the Release Management section of Education Cloud Settings.

Here's how to set up new features and activate a release.

1. On the day of the major Sandbox release, go to the Education Cloud Settings page and click **Go to Release Management** to read about the new features. Think about and plan for the best time to set them up.
2. Before the next major Sandbox release, follow the links from the EDA Release Manager to the documentation and in your sandbox environment complete the required setup tasks for each new feature or enhancement. If desired, further customize the feature for your institution. Not every new feature requires setup. When setup is required, however, you might need to perform one or more of these tasks.
    
    - Set or verify object and field permissions for system administrator and other profiles
    - Assign Apex class access to profiles
    - Configure sharing settings for relevant objects
    - Configure record types and picklists
    - Configure object tabs, related lists, and list views
    - Create or customize Lightning record pages or Lightning components
    - Complete other, feature-specific setup tasks
3. When all gated features are configured in your sandbox environment, on the Education Cloud Settings page, in the Release Management component, click **Activate Current Release**.
    
    ![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_important.png)
    
    Important Be sure you're ready to activate when you click the button. Once a release is activated, it can't be deactivated.
4. Verify that everything works as expected in Sandbox.
5. In Production, repeat the configuration and activate the release. Then verify that everything works as expected in Production, too.

It's important to complete all required setup for each release's new features even if you don't intend to use the features in your org. Security settings are especially critical to keep up-to-date. _Setting up new features within one major release and keeping security settings current helps prevent your users from experiencing errors_.