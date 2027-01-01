---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e2e2a52275aa61fb3af3481f52f48a07342fcffed61068b3f650fc8a88bee88
title: Guidelines for In-App Guidance in Managed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/customhelp_iag_packages.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.customhelp_iag_packages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b49571343bdccaa679d1e4931caef1040e57964aff56c53f6f79b4f5d1ff96b
description: You can include prompts and walkthroughs for Lightning Experience in a managed package, with some limitations.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Guidelines for In-App Guidance in Managed Packages

You can include prompts and walkthroughs for Lightning Experience in a managed package, with some limitations.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with a limited number of active walkthroughs in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Enablement, which is available in <strong>Developer</strong> Edition with a limited number of add-ons and with Sales, Service, or Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong> and <strong>Einstein 1 Sales Edition</strong>Editions for an additional cost</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">In-app guidance in Experience Cloud sites with Partner Enablement requires an Enablement add-on license and <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;language=en_US" target="_blank">supported PRM add-on license</a>.</td></tr></tbody></table>

## Before Creating a Package

For information about creating a managed package, see [Use Managed Packages to Develop Your AppExchange Solution](https://developer.salesforce.com/docs/atlas.en-us.packagingGuide.meta/packagingGuide/managed_packaging_intro.htm) and [Components Available in Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/packaging_packageable_components.htm).

For developer information about the in-app guidance records included in the managed package, see the [Prompt](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_prompt.htm) and [PromptVersion](https://developer.salesforce.com/docs/atlas.en-us.object_reference.meta/object_reference/sforce_api_objects_promptversion.htm) object reference.

You can package in-app guidance even if you haven’t purchased the Enablement add-on license.

## After Installing a Package

After you install a managed package that includes in-app guidance, the In-App Guidance page in Setup lists the packaged prompts or walkthroughs.

- The Created By column shows the name of the admin who installed the package.
- The Package column indicates that the in-app guidance was installed with a package.
- The Active column shows the status that the package owner set. For example, a prompt that’s active when it was packaged remains active after you install the package. You can change the status anytime after installing the package.

## Other Data in Packages

Data other than in-app guidance that’s included in the managed package can affect whether the in-app guidance installs successfully.

- If the package includes a custom profile that isn’t part of your Salesforce org, the in-app guidance is installed, but it doesn’t include those custom items. For example, you install a prompt with several custom profiles not included in your org. The prompts are installed without those custom profiles.
- If the package includes a custom permission that isn’t a part of your Salesforce org, the installation fails.
- If the package includes a standard app that isn’t part of your Salesforce org, the in-app guidance is installed, but it’s not usable.
- If the package owner included translated labels, they can be installed from the package.

Always consult the package owner for specific details about the package containing in-app guidance.

## Walkthroughs in Packages

- If a managed or unmanaged package includes walkthroughs for standard apps, walkthroughs are installed. If you don’t have the Enablement add-on license, limits on free walkthroughs in Lightning Experience apply.
- If a security-reviewed, managed package includes walkthroughs with at least one step on a page within a custom app, users can see the walkthroughs even if you don’t have the Enablement add-on license.

## Prompts for Quick Actions in Packages

For targeted prompts in an unmanaged package associated with a quick action in Lightning Experience, the quick action component isn’t included in the package. The package can only be installed in an org that has a quick action with the same name as the quick action targeted by the prompt.

When targeted prompts are installed from a managed package, the quick actions they target aren’t included in the package. Those quick actions must be added to the page where the prompt appears. Otherwise, the prompt has nothing to target and becomes a floating prompt.

## Editing and Cloning In-App Guidance in Packages

In-app guidance cloned from managed packages doesn’t receive updates from the package owner.

For in-app guidance installed from packages, you can edit only the schedule, profiles, permissions, and status settings. You can’t add, remove, or reorder steps from a walkthrough installed from a managed package.

For cloned prompts and walkthroughs, you can edit any setting except the in-app guidance type (prompt or walkthrough).