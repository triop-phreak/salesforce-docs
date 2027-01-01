---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e28299770011bee229d0d9c73ef3109e5193a16f481d070b73729f07fb16d397
title: Security Center Essentials Metrics and Use Cases
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/sce_security_center_essentials_metrics_and_use_cases.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.sce_security_center_essentials_metrics_and_use_cases.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3dd661ff7fbb4e13e071d1238a048eb7b1a5fbe579040b8d14e56679547d6f5c
description: Security Center Essentials shows your org’s Security Health Check score plus six other key security metrics. Learn the basics here and refer to related help topics for more information.
products:
  - Security
release: "264"
---
# Security Center Essentials Metrics and Use Cases

Security Center Essentials shows your org’s Security Health Check score plus six other key security metrics. Learn the basics here and refer to related help topics for more information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> editions</td></tr></tbody></table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-security-264-0-0-production-enus/2c0890c6-af39-462b-a32e-35346655b22d/images/icon_note.png)

Note

This content relates to Security Center Essentials. Licensed Security Center customers get the full-featured, multitenant version with additional capabilities.

## Connected Apps Metric

The dashboard’s Connected Apps tile tells you how many connected apps are installed for your org. Connected apps are third-party applications that integrate with Salesforce through APIs and standard protocols, such as OAuth.

Go to the Connected Apps Metric detail page to see the name of each connected app, its version, when it was installed, who installed it, and more. Track changes to your connected apps to learn where you should take action, such as restricting connected app access by user profile or requiring multi-factor authentication, if needed.

For more information, see [Connected Apps](https://help.salesforce.com/s/articleView?id=xcloud.shr_connected_apps.htm&type=5&language=en_US) and [Manage Access to a Connected App](https://help.salesforce.com/s/articleView?id=xcloud.connected_app_manage.htm&type=5&language=en_US) in Salesforce Help.

## Login IP Ranges Metric

The dashboard’s Login IP Ranges tile tells you how many login IP ranges are configured for your org. Login IP ranges are profile-level settings that control which IPs users can log in from to Salesforce or apps.

Go to the Login IP Ranges Metric detail page for information about configured login IP ranges, including when each range was created, the start and end addresses of each range, and the name of the user profile the range was created for. Track changes to your login IP ranges to learn where you should take action such as creating and updating login IP ranges to block login attempts that don’t come from an approved network.

For more information, see [Limit Login IP Ranges](https://help.salesforce.com/s/articleView?id=xcloud.shr_limit_login_ip_ranges.htm&type=5&language=en_US) and [Restrict Login IP Addresses in Profiles](https://help.salesforce.com/s/articleView?id=platform.login_ip_ranges.htm&type=5&language=en_US) in Salesforce Help.

## Managed Packages Metric

The dashboard’s Managed Packages tile tells you how many managed packages are installed for your org. Managed packages are secure, upgradeable bundles of app components, such as Apex code, custom objects, flows, and Lightning pages, distributed on AppExchange or AgentExchange.

Go to the Managed Packages Metric detail page to see information about managed packages, such as each package’s release status and whether it has passed AppExchange security review. Track changes to your connected apps to learn where you should take action such as uninstalling a managed package or restricting access to it, if needed.

For more information, see [Manage Installed Packages](https://help.salesforce.com/s/articleView?id=xcloud.distribution_managing_packages.htm&type=5&language=en_US) in Salesforce Help.

## Security Health Check Metric

The dashboard’s Security Health Check tile shows your org’s Health Check score for the most recent 30 days based on how well its security settings meet either the Salesforce Baseline Standard or a custom baseline you create and select as the default.

Go to the Security Health Check metric detail page to see how well your org’s security settings comply with your org’s selected baseline. Settings that meet or exceed compliance raise the score. Click the score number in the Totals by Date table to view details on high–, medium–, and low-risk security settings. Make adjustments where needed.

For more information, see [How is the Health Check Score Calculated?](https://help.salesforce.com/s/articleView?id=xcloud.security_health_check_score.htm&type=5&language=en_US) in Salesforce Help.

## Security Health Check Baselines Metric

The Security Health Check Baselines metric is available from the dashboard’s Configuration Metrics list. It does not appear on the dashboard as a tile.

Go to the Security Health Check Baselines Metric detail page to see details such as when health check baselines were added, deleted, updated, or set as the default for Security Health Check to use in its score calculations; and who made the changes. Edit the default baseline or set a different default baseline if needed.

For more information, see [Create a Custom Baseline for Health Check](https://help.salesforce.com/s/articleView?id=xcloud.security_custom_baseline_create.htm&language=en_US&type=5) in Salesforce Help.

## Trusted IP Ranges Metric

The dashboard’s Trusted IP Ranges tile tells you how many trusted IP ranges are configured for your org. Trusted IP ranges are org-level settings that control Salesforce login access and can allow users to bypass identity verification, depending on configuration. These ranges also apply to connected apps.

Go to the Trusted IP Ranges Metric detail page for information about configured trusted IP ranges, including the Start Address and End Address of each range.

For more information, see [Set Trusted IP Ranges for Your Org in Salesforce Help](https://help.salesforce.com/s/articleView?id=xcloud.security_networkaccess.htm&type=5&language=en_US).

## Unmanaged Packages Metric

The dashboard’s Unmanaged Packages tile tells you how many unmanaged packages are installed for your org. Unmanaged packages are open, customizable bundles of components that you access and install from platforms like GitHub or AppExchange. Unmanaged packages don’t offer vendor support or upgrades.

Go to the Unmanaged Packages Metric detail page to see information about unmanaged packages, such as the name of each package and its version. Track changes to your unmanaged packages to learn where you should take action, such as uninstalling an unmanaged package or restricting access to it, if needed.

For more information, see [Manage Installed Packages](https://help.salesforce.com/s/articleView?id=xcloud.distribution_managing_packages.htm&type=5&language=en_US) in Salesforce Help.