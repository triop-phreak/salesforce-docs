---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e3b85ff4a90c810606b5f3a247f2e6f46d20de6fe26f0e1de7c525d4d79c8fb
title: Prepare for the Advertising Sales Management Upgrade
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_upgrade_summer_26_prepare.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_summer_26_prepare.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc00c938536095103aa2b9d5bcd8dda1c5c6ebdc3ada6bdbbb188105644088ae
description: Before you upgrade Advertising Sales Management components, prepare your Salesforce org.
products:
  - Media
release: "264"
---
# Prepare for the Advertising Sales Management Upgrade

Before you upgrade Advertising Sales Management components, prepare your Salesforce org.

![Managed Package Icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/media_entertainment/images/media_package_icon.png) _This is an Advertising Sales Management on Managed Package feature. For Advertising Sales Management on Salesforce Platform, see [Advertising Sales Management on Salesforce Platform](https://help.salesforce.com/s/articleView?id=ind.media_ad_sales_management.htm&release=264.0.0&type=5 "Advertising Sales Management, built on the Salesforce Platform, let's publishing companies maximize their advertisement sales revenue by unifying their ad sales operations. Media planners and sales reps can easily plan, execute, and measure their media campaigns with prebuilt capabilities that are tailored to drive operational efficiencies and accelerate sales cycles.")._

Familiarize yourself with the [Advertising Sales Management Known Issues](https://help.salesforce.com/s/articleView?id=ind.media_advertising_sales_management_known_issues.htm&language=en_US), regarding the use of an older version of Advertising Sales Management on the latest version of the Communications, Media, and Energy managed package.

1. Install the [Alpha version of IDX Workbench](http://vlocity.s3-website-us-east-1.amazonaws.com/electron/index-alpha.html), and familiarize yourself with the process to [configure IDX Workbench for deployment between orgs](https://help.salesforce.com/s/articleView?id=xcloud.os_configure_for_deployment_between_orgs.htm&language=en_US).
    
    If you're migrating from an org that was set up by using static resources, follow this documentation. However, if you're upgrading by using static resource files, then set the local repository that you extracted the static files into as the source in IDX Workbench.
    
    Salesforce recommends that you use macOS with the Alpha version of IDX Workbench.
2. Download a Advertising Sales Management Summer '26 YAML file based on whether you use Omnistudio for Managed Packages or Omnistudio:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><tbody><tr class=""><th style="vertical-align:top;" headers="d19405e79-option" id="d19405e83">Omnistudio for Managed Packages</th><td style="vertical-align:top;" headers="d19405e79-desc d19405e83"><a href="https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/262_upgrade_mp_runtime.project.yaml" target="_blank">YAML file</a></td></tr><tr class=""><th style="vertical-align:top;" headers="d19405e79-option" id="d19405e94">Omnistudio</th><td style="vertical-align:top;" headers="d19405e79-desc d19405e94"><a href="https://resources.docs.salesforce.com/rel1/doc/en-us/static/misc/262_upgrade_std_runtime.project.yaml" target="_blank">YAML file</a></td></tr></tbody></table>
    
    The YAMLs contain only components that were updated in this release. No new components were added in the release.

If you haven't already, apply fully qualified namespaces to both built-in and custom Integration Procedures and Data Mappers. Using fully qualified names for all invoked package classes ensures uninterrupted remote action calls in Omnistudio Standard Runtime and prevents class-not-found errors. For information, see [Fully Qualified Namespace Requirement for Package Classes](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_omnistudio_security_fix.htm&type=5&language=en_US).