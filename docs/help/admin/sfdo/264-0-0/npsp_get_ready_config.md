---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0f33556c3b1e86d16c0ea71960720584369d336847b8444318ab8a1c8f0144b
title: Get Ready to Configure NPSP
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/npsp_get_ready_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.npsp_get_ready_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1c31720dd73d6f8d028246a3fa303ddaf1165dd0c73615bf8387302d684b920c
description: Welcome to the Nonprofit Success Pack configuration articles! These articles contain the configuration instructions you need to complete after you install Nonprofit Success Pack (NPSP). There are also articles that teach you how to configure specific NPSP features, such as Engagement Plans, In-Kind Gifts, or Batch Data Import.
products:
  - Nonprofit
release: "264"
---
# Get Ready to Configure NPSP

Welcome to the Nonprofit Success Pack configuration articles! These articles contain the configuration instructions you need to complete after you install Nonprofit Success Pack (NPSP). There are also articles that teach you how to configure specific NPSP features, such as Engagement Plans, In-Kind Gifts, or Batch Data Import.

- **[Do I Need To Complete These Configurations?](https://help.salesforce.com/s/articleView?id=sfdo.npsp_get_ready_config.htm&release=264.0.0&type=5)**  
    Figure out if you need to make these customizations in your NPSP org.
- **[Installer vs. Trial](https://help.salesforce.com/s/articleView?id=sfdo.npsp_get_ready_config.htm&release=264.0.0&type=5)**  
    Learn about the two primary ways to get NPSP.
- **[Security Model Considerations](https://help.salesforce.com/s/articleView?id=sfdo.npsp_get_ready_config.htm&release=264.0.0&type=5)**  
    Prerequisites for configuring NPSP.
- **[A Note of Encouragement](https://help.salesforce.com/s/articleView?id=sfdo.npsp_get_ready_config.htm&release=264.0.0&type=5)**  
    This is a massive undertaking, no doubt about it. There are a lot of steps to follow, some of which may be new to you.

## Do I Need To Complete These Configurations?

Figure out if you need to make these customizations in your NPSP org.

These articles are for you if:

- **You installed NPSP 3 on top of your existing Developer or Production org from the** [**managed package installer**](https://install.salesforce.org/products/npsp/install) **on the Salesforce.org install page,** and you’re ready to tackle the post-installation configuration steps. **Start with [Post Installation Configuration](https://help.salesforce.com/s/articleView?id=sfdo.npsp_post_install_config_steps.htm&release=264.0.0&type=5 "Start here if you installed Nonprofit Success Pack (NPSP) on top of your existing Salesforce org.")** .
    
    \- OR -
- **You installed NPSP 3 from the** [**Trial signup form**](https://www.salesforce.org/npsp-trial/) **on the Salesforce.org trials page,** but your package version doesn't contain new features you want to configure. **Start with [Feature Configuration Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_feat_config_overview.htm&release=264.0.0&type=5 "NPSP introduces many new features over time. If you aren't starting from a new Trial, you have to enable or configure those features before you can use them. And as an admin, you have control over what to implement in your org (and when).")** and follow the steps for the specific feature(s) you want to configure.

If your organization is using a version of NPSP prior to NPSP 3, you should upgrade before configuring NPSP. For more information, read [Upgrade to Nonprofit Success Pack from a Previous Version of NPSP](https://help.salesforce.com/s/articleView?id=sfdo.npsp_upgrade_from_a_previous_version.htm&release=264.0.0&type=5 "This guide is for users considering the upgrade from a previous version of NPSP to the latest version.").

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-nonprofit_success_pack-264-0-0-production-enus/512f3a60-da1a-42f6-a8e0-d8d5a90bbe2f/images/icon_tip.png)

Tip If you’re not sure [which version of NPSP you’re using](https://help.salesforce.com/s/articleView?id=sfdo.npsp_which_version_am_i_using.htm&release=264.0.0&type=5 "This article will help you figure out which NPSP product you have installed.") , explore how your org is configured and compare it with the instructions in [Post-Installation Configuration Steps](https://help.salesforce.com/s/articleView?id=sfdo.npsp_post_install_config_steps.htm&release=264.0.0&type=5 "Start here if you installed Nonprofit Success Pack (NPSP) on top of your existing Salesforce org.") . If you already have the Sales Processes, Opportunity stages, and record types outlined in the post-installation configuration section, you can move on to [Feature Configuration Overview](https://help.salesforce.com/s/articleView?id=sfdo.npsp_feat_config_overview.htm&release=264.0.0&type=5 "NPSP introduces many new features over time. If you aren't starting from a new Trial, you have to enable or configure those features before you can use them. And as an admin, you have control over what to implement in your org (and when).").

## Installer vs. Trial

Learn about the two primary ways to get NPSP.

There are two primary ways you can install NPSP in your Salesforce org:

1. Through the [managed package installer](https://install.salesforce.org/products/npsp/install).
2. Through [NPSP Trial signup](https://www.salesforce.org/trial/npsp/).

Nonprofit organizations that are new Salesforce customers often get NPSP by signing up for the NPSP Trial. Organizations that are already Salesforce customers often get NPSP through the managed package installer.

The NPSP Trial includes many of the latest features enabled by default and is the most "complete" configuration in terms of how Salesforce intends NPSP to be used.

The managed package installer does not include all the same components in the same configuration as the Trial. Therefore, if you got NPSP through the installer you'll want to follow the [Post Installation Configuration](https://help.salesforce.com/s/articleView?id=sfdo.npsp_post_install_config_steps.htm&release=264.0.0&type=5 "Start here if you installed Nonprofit Success Pack (NPSP) on top of your existing Salesforce org.") to enable all the features that are automatically included in the Trial.

## Security Model Considerations

Prerequisites for configuring NPSP.

We've written these configurations assuming that the following elements of your security model have already been deployed:

- Users
- Sharing Settings
- Profiles
- Permission Sets
- Roles
- Public Groups

Many tasks require you to configure object and field level security, as well as assignment of record types and page layouts. It's much more efficient to perform that configuration with the key elements such as users and profiles already available in your org.

If you're unfamiliar with data security configuration, here are some resources:

- [Data Security Trailhead module](https://trailhead.salesforce.com/en/content/learn/modules/data_security)
- [Salesforce Security Guide](https://developer.salesforce.com/docs/atlas.en-us.220.0.securityimplguide.meta/securityimplguide/salesforce_security_guide.htm)
- [Who Sees What video series](http://salesforce.vidyard.com/watch/b1bqnmfg2vyzq7v6zxqjpg)

## A Note of Encouragement

This is a massive undertaking, no doubt about it. There are a lot of steps to follow, some of which may be new to you.

But you don’t have to go it alone.

The [Nonprofit Hub community](https://trailhead.salesforce.com/trailblazer-community/groups/0f9300000001ocxcaa) is here to help answer questions and provide moral support. So please, don’t hesitate to reach out, ask questions, and connect with other NPSP users.

So grab a cup of coffee, crank up the music, and dive in!