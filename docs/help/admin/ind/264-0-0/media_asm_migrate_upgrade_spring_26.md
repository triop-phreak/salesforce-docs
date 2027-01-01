---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6f47ae20dbae0019603c3ab601a9c8471435b8f6fee700a49a4a2d9d6a3a17df
title: Upgrade Advertising Sales Management from Winter '26 to Spring '26
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/media_asm_migrate_upgrade_spring_26.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_upgrade_spring_26.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 94424619d210af7a144be3ed86cf823a30c7c0b4e37a539802524a3b12bcdcb0
description: Advertising Sales Management upgrades automatically from Winter '26 to Spring '26, requiring no manual steps. The system preserves your existing data and configuration settings, and the upgrade causes no service interruption.
products:
  - Media
release: "264"
---
# Upgrade Advertising Sales Management from Winter '26 to Spring '26

Advertising Sales Management upgrades automatically from Winter '26 to Spring '26, requiring no manual steps. The system preserves your existing data and configuration settings, and the upgrade causes no service interruption.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-media_entertainment-264-0-0-production-enus/60191ae9-71d4-425c-88e4-3d57bee8f54c/images/icon_important.png)

Important

If you’re unable to delete a media plan line item in the upgraded org, check if the Apexclasscheck Omni interaction configuration equals True. If it is, update the integration procedure configuration to resolve the issue. For more information, see [Update Integration Procedure to Enable the Delete Operations](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_upgrade_workaround_spring_26.htm&release=264.0.0&type=5 "If your Omni interaction configuration apexclass equals True in your org, you can't delete line items in media plans. Update the vplAds-DeleteLineItem integration procedure configuration to resolve this issue.").

- **[Update Integration Procedure Configuration to Enable Line Item Deletions](https://help.salesforce.com/s/articleView?id=ind.media_asm_migrate_upgrade_workaround_spring_26.htm&release=264.0.0&type=5)**  
    If your Omni interaction configuration apexclass equals True in your org, you can't delete line items in media plans. Update the vplAds-DeleteLineItem integration procedure configuration to resolve this issue.
- **[Fully Qualified Namespace Requirement for Package Classes](https://help.salesforce.com/s/articleView?id=ind.media_asm_upgrade_omnistudio_security_fix.htm&release=264.0.0&type=5)**  
    Apply fully qualified namespaces to both built-in and custom Integration Procedures and Data Mappers to ensure uninterrupted remote action calls in Omnistudio Standard Runtime. Including the required namespace prevents class-not-found errors during remote action calls in Omnistudio. Use fully qualified names for all invoked package classes to ensure uninterrupted updates for line items and other built-in components.