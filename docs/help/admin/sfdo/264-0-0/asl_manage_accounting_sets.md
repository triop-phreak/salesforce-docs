---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d317d76d5a46671d710ad9203e69619689597d31bf75bd5cd0f07ebb6352502e
title: Manage Accounting Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/asl_manage_accounting_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.asl_manage_accounting_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 663aff84704c29bbd4be89bf0810cde35f38971366829fea687a957f0618c62f
description: When you're done configuring accounting sets, activate them. After you do so, you can no longer change the object model but you can deactivate it in order to update its other settings.
products:
  - Education
  - Cross Cloud
release: "264"
---
# Manage Accounting Sets

When you're done configuring accounting sets, activate them. After you do so, you can no longer change the object model but you can deactivate it in order to update its other settings.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="REQUIRED EDITIONS AND USER PERMISSIONS"><caption>REQUIRED EDITIONS AND USER PERMISSIONS</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Accounting Subledger</td></tr></tbody></table>

 
| User Permissions Needed |   |
| --- | --- |
| To manage accounting sets: | Manage Accounting Subledger |

Only admin users can activate and deactivate accounting sets.

## Activate Accounting Sets

1. From Setup, in the Quick Find box, enter Accounting Sets, and then select **Accounting Sets**.
2. Next to the accounting set to activate, click ![Show Actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/resources-product/images/show_more_actions_icon.png), and then select **Activate**.
3. Click **OK**.

Because activating accounting sets sends requests to the Data Processing Engine for data validation and creation, it can take some time to complete.

## Edit or Deactivate Accounting Sets

To edit accounting sets, deactivate them first. You can't edit or delete accounting field mappings related to an active accounting set. Salesforce ignores the deactivated accounting sets' source records when creating accounting data. After you're done with your edits, reactivate the accounting sets. As with other significant changes, we recommend testing your changes in a sandbox before deploying them.

1. From Setup, in the Quick Find box, enter Accounting Sets, and then select **Accounting Sets**.
2. Next to the accounting set to edit, click ![Show Actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/resources-product/images/show_more_actions_icon.png), and then select **Deactivate**.
3. Click **OK**.
    
    Because deactivating accounting sets sends requests to the Data Processing Engine for data validation, it can take some time to complete.
4. Click ![Show Actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/resources-product/images/show_more_actions_icon.png) again, and then select **Edit**.
5. Make your edits and then save your changes.
6. From the Accounting Sets page, next to the accounting set to activate, click ![Show Actions icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-accounting_subledger-264-0-0-production-enus/5fb449a3-815e-4c33-8afd-0b051df8ddc3/resources-product/images/show_more_actions_icon.png), and then select **Activate**.
7. Click **OK**.