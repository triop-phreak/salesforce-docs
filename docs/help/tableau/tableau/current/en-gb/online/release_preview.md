---
schema_version: "1"
llms_txt: https://docs.salesforce.com/tableau/llms.txt
id: 6d2109aff3c6a9206588d3a3cb9925631b45c807eff3c91974daeb29be555415
title: About Tableau Release Preview
collection: tableau
version: current
locale: en-gb
portal_url: https://docs.salesforce.com/tableau/current/en-gb/online/release_preview.md
canonical_url: https://help.tableau.com/current/online/en-gb/release_preview.htm
source_site: help.tableau.com
content_type: documentation
content_hash: c26ef2987bae124f792900c2d60e82d15c6f56c98f3fdddb396323af0ea11884
description: Create release preview sites to assess Tableau Cloud major releases before production.
---
[Skip to main content](#main-content)

# About Tableau Release Preview

Starting in April 2025, [cloud administrators](https://help.tableau.com/current/online/en-gb/cloud_manager_admin.htm) can create release preview sites to assess the functional changes in Tableau Cloud major releases before they are applied to production environments. This topic outlines scenarios where creating a release preview site is beneficial, such as for integration testing, compliance and release readiness. It also provides detailed instructions on how to create a release preview site using Tableau Cloud Manager (TCM).

**Note:** Release preview is available only for Tableau+ customers. For more information, see [About Tableau+ Bundle](https://help.tableau.com/current/online/en-gb/to_tab_plus_features.htm).

## Getting started

A release preview site allows administrators and authorised users to assess new features and functional changes ahead of production upgrades in Tableau Cloud. These sites are hosted in dedicated limited-release preview environments and are updated separately from standard Tableau Cloud sites. Each preview site you create counts against the 50 sites granted to you as part of your Tableau+ edition.

Consider creating a release preview site for these scenarios:

- **Integration testing:** Test your unique configurations and integrations with the upcoming release. This helps you prepare for changes and make any necessary adjustments before they are applied to production sites.
- **Compliance:** Make sure that your organisation's analytics practices and procedures comply with regulatory standards and internal policies, such as GxP and SOX.
- **Release readiness:** Understand what’s new and how it works to develop communication, training and adoption plans for your end users.

## Release communication

Cloud and site administrators of release preview sites will receive in-product notifications within the preview site two weeks before the release and after the update is complete. Notifications include the tentative release schedule and link to Tableau Cloud Help documentation.

Release deployment to release preview sites is separate from the standard Tableau release process. Release preview sites will be updated with major releases at least two weeks ahead of standard Tableau Cloud sites. For more information about Tableau Cloud maintenance communication and release cadence, see [Tableau Cloud System Maintenance](https://help.tableau.com/current/online/en-gb/to_maintenance_schedule.htm).

## Create a release preview site

Similar to other sites in your tenant, cloud administrators can create a release preview site through Tableau Cloud Manager (TCM). To create a release preview site, follow these steps:

1. Sign in to Tableau Cloud Manager as a cloud administrator.
2. On the Sites page, select New Site.
3. In the New Site dialog, go to Site location, and select a location with a ‘Release Preview’ prefix from the drop-down menu. For example, `Release Preview - US West - Oregon`.
    
    ![](/tableau/current/en-gb/online/en-gb/Img/release_preview_site_location.png)
4. Complete the remaining fields in the dialog and then select Create.

For more information about managing sites in TCM, see [Add, Rename, Delete or Activate Sites](https://help.tableau.com/current/online/en-gb/cloud_manager_sites.htm).

## Explore feature changes with Tableau Release Navigator

You can use the Tableau Release Navigator dashboard to explore changes deployed to release preview sites. The included features are visible in the dashboard until the changes are applied to production environments.

![](/tableau/current/en-gb/online/en-gb/Img/release_preview_navigator.png)

To see features included in release preview sites, follow these steps:

1. Go to [Tableau Cloud Release Notes](https://help.tableau.com/current/online/en-gb/whatsnew_online.htm) and scroll down to the Tableau Release Navigator dashboard. Bear in mind that the embedded table might look different depending on your browser’s zoom level. For a better viewing experience, you can see the full dashboard on [Tableau Public](https://public.tableau.com/app/profile/tableau.core.product.marketing/viz/ReleaseNavigator-V21/FeaturesInVersionDash).
2. Find \[Release Preview\] at the beginning of each item’s description to see the features available on your preview site. Release preview updates are at the top of the dashboard.
3. To access feature-specific documentation, select or hover over the feature. A tooltip will appear with a link to the Tableau Cloud Help topic.
    
    **Note:** Release preview links use a temporary URL, such as `https://help.tableau.com/**release-preview**/online/en-us/<feature_name>`. These topics describe upcoming features and are subject to change. See the current version of Tableau Help for final feature details after production upgrades. For example: `https://help.tableau.com/**current**/online/en-us/<feature_name>`.