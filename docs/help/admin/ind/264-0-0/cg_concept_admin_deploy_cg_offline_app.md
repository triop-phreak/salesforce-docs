---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ea2db5a94d4a12d1f7e09d4adb9ddb6f6251fa99a07618aa3efad403fac60755
title: Deploy Customizations to the Consumer Goods Offline Mobile App
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/cg_concept_admin_deploy_cg_offline_app.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.cg_concept_admin_deploy_cg_offline_app.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c3d5cf4a66a53187082c60e429b63551daa71bfced985fd9fc28374c50889e7a
description: Create a deployment package of the customized mobile app artefacts in Visual Studio Code Based Modeler. Then, deploy this package to all users or specific users of the Consumer Goods Cloud mobile app by using the Sync Management app.
products:
  - Consumer Goods
release: "264"
---
# Deploy Customizations to the Consumer Goods Offline Mobile App

Create a deployment package of the customized mobile app artefacts in Visual Studio Code Based Modeler. Then, deploy this package to all users or specific users of the Consumer Goods Cloud mobile app by using the Sync Management app.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have Consumer Goods Cloud enabled.</td></tr></tbody></table>

Customize the Consumer Goods Cloud mobile app by using [Visual Studio Code Based Modeler for Consumer Goods Cloud](https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_getting_started_parent.htm&type=5&language=en_US).

To create a deployment package of the the mobile app changes, run the `sf modeler workspace package` command from your Modeler workspace. From the [Deployment Packages](https://help.salesforce.com/s/articleView?id=ind.se_concept_dep_intro.htm&type=5&language=en_US) page in Sync Management, upload and assign the deployment package to all or specific users.

#### See Also

- [Deployment Packages](https://help.salesforce.com/s/articleView?id=ind.se_concept_dep_intro.htm&type=5&language=en_US)