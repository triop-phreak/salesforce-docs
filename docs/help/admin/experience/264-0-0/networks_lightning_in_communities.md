---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb4ac33a3b1989e65bdce4f50aaa4d7ce8623eff1954dc08c96e598acae476e2
title: How Experience Cloud Uses Lightning
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_lightning_in_communities.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_lightning_in_communities.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 28cb4154bce72796907eda4500ad7058ccd2257e649b9106423e0c3017a30830
description: There’s lots of Lightning striking Salesforce these days and it can be tricky to know how it all works together. Here's the rundown.
products:
  - Experiences
release: "264"
---
# How Experience Cloud Uses Lightning

There’s lots of Lightning striking Salesforce these days and it can be tricky to know how it all works together. Here's the rundown.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

## What is Salesforce Lightning?

Lightning includes a new experience, framework, and environment. Lightning makes it easier to build responsive applications for any device.

Lightning includes these technologies:

- Lightning Component Framework, which gives you a UI development framework that accelerates development and app performance.
- Lightning App Builder lets you build Lightning pages visually, without code, using standard and custom Lightning components. You can make your Lightning components available in the Lightning App Builder, so admins can build custom user interfaces without code.
- Experience Builder is like the Lightning App Builder, except that it’s used to design and build Experience Builder sites using Lightning components. Just like Lightning App Builder, you can use standard or custom components so admins can create Experience Builder pages with point-and-click customization.

Some Salesforce products built with the Lightning framework include Lightning Experience, the Salesforce mobile app, and the various Experience Builder site templates (like Customer Service, Partner Central, and Help Center) and Lightning Bolt Solutions.

## What is Lightning Experience?

Lightning Experience is the name of for the desktop user experience, intended for internal Salesforce users only. For more information, see the [Lightning Experience section](https://help.salesforce.com/articleView?id=lex_intro.htm&language=en_US) in Salesforce Help.

## When people talk about “Lightning sites”, what do they mean?

Lightning in the context of Experience Cloud means the use of Lightning components to build communities, sites, and portals. Build using templates, such as Customer Service, Partner Central, or [Lightning Bolt Solutions](https://help.salesforce.com/articleView?id=community_builder_export_overview.htm&language=en_US).

## How is the Lightning framework used in Experience Cloud sites?

Experience Cloud sites and Lightning Experience use the same _underlying_ Lightning framework technology—but it isn’t necessary to enable Lightning Experience to use Experience Cloud sites.

Think of it this way: You have a dishwasher and a washing machine in your house. Can you turn one on without the other? Yes. Sure, they have a few things in common: They both need electricity to work, they both live in your house, and have the word “wash” in their names. But they run independently of one another.

## Do I first turn on Lightning Experience in my internal org to use Experience Builder sites?

No. It’s not required that you enable Lightning Experience to use Experience Builder sites, such as Customer Service, Partner Central, and Lightning Bolt Solutions. Experience Cloud sites use the same underlying technology as Lightning Experience, _but are independent of one another_

## If I turn on Lightning Experience in my internal org, can I still use the Salesforce Tabs + Visualforce template for a site?

Yes! Turning on Lightning Experience for your internal users has no impact on what templates you use in our external-facing sites.

You can build your site with the Lightning framework or with Visualforce. The UI enabled in your internal Salesforce org makes no difference to what UI technology you use for your external-facing site.

## If I build a custom Lightning component for the Lightning App Builder, can I use it in Experience Builder?

Yes! See the [Experience Cloud Developer Guide](https://developer.salesforce.com/docs/atlas.en-us.communities_dev.meta/communities_dev/components_config_for_builder.htm) for more information.

## Can I enable Lightning Experience for my Salesforce Tabs + Visualforce sites?

No. By definition, a Salesforce Tabs + Visualforce site uses Visualforce technology under the hood. There's no button in a Salesforce Tabs + Visualforce site that allows you to switch to Lightning technology. Also, remember that Lightning Experience is a user experience that’s for internal Salesforce users only.

If you want a site with the Lightning look and feel, create one with a template that uses Lightning technology.

## If I turn on Lightning Experience in my internal Salesforce org, are there Experience Cloud features that I can't use?

Switch to Salesforce Classic for the following functionality.

   
| Feature or Setting | Available with Differences | Not Available | Notes |
| --- | --- | --- | --- |
| Global header |   | ![Checkmark icon indicating true](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png) | To switch between your org and Experience Cloud sites in Lightning Experience orgs, use the App Launcher. |
| Cloning or creating email templates as a Partner Community or Customer Community Plus user |   | ![Checkmark icon indicating true](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png) |   |
| Enabling WDC Thanks to use Mission Badges in Experience Builder sites |   | ![Checkmark icon indicating true](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/resources-global/_corporate/images/checkmark.png) |   |

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note Most of the Experience Cloud functionality that isn’t supported in Lightning Experience affects only Salesforce admins. But being limited to admins doesn’t prevent you from enabling Lightning Experience in your org. You can always enable Lightning Experience for most profiles in your Salesforce org, and give the System Admin profile the option to switch to Salesforce Classic.