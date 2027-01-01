---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c609a15071629925419eaff4390be5b6bc130195990234a932dfc4b6db23dea5
title: Migrate Delivery of Framework Contracts to RTAs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_ac_migratedelivery.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_ac_migratedelivery.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 111f2a821fee0d41020b448ba82efbd71075dde4c4d0470fcb9de337b3629a30
description: The Consumer Goods Cloud Mobile App Framework transforms framework-specific contracts to runtime artifacts.
products:
  - Consumer Goods
release: "264"
---
# Migrate Delivery of Framework Contracts to RTAs

The Consumer Goods Cloud Mobile App Framework transforms framework-specific contracts to runtime artifacts.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Professional</strong>, <strong>Unlimited</strong>, and <strong>Enterprise</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

Migration is enabled by the internalMode switch in the generator that triggers the transformation of framework-specific contracts to RTAs. This process ensures that all framework-specific contracts are packaged and deployed within the framework. Don’t maintain the contracts in Modeler. If a contract is created with the same name as a Framework contract, a warning is thrown in logs.

The Framework contracts are localized by using the Framework labels. These labels are a part of the installed Modeller Update Packages. If the Implementation Backend Environment isn’t updated, default labels are used. The values can be edited in the Framework section of the locale files. If the IBE and the locales are updated, and a new deployment is built, the localized values are used.

Examples for such contracts are PrintPreview, About, and PrinterSettings.

The internalMode switch asks the generator to build framework RTAs instead of application RTAs. It also modifies the name of the resulting rtas.json file to fwrtas.json. The fwrtas.json file consists of all the generated framework RTAs.

The existing ui.js and engine.js files are replaced by the newly created fwrtas.json file when the switch is set to native builds. After it’s created, the RTAs are saved in a folder that is a part of framework codebase and are maintained by Consumer Goods Cloud Mobile App Framework.