---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a9af9276d50af5bf82838e6f7cb50531ecf5c2e57424b3feed3c85609cd7699d
title: Licenses and Permissions for TPM Revenue Prediction
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_admin_analytics_licenses_tpo.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_admin_analytics_licenses_tpo.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d4a3b9bbd7134c54239429a6ae592340a90eb30a788844ab2459e876d49bfd4e
description: To predict uplift in TPM ensure that you enable TPM Revenue Prediction and Revenue Intelligence for Consumer Goods or CRM Analytics for Consumer Goods add-on licenses in your Salesforce organization. Additionally, assign the CRM Analytics Plus User permission set to your CG processing services user.
products:
  - Consumer Goods
release: "264"
---
# Licenses and Permissions for TPM Revenue Prediction

To predict uplift in TPM ensure that you enable TPM Revenue Prediction and Revenue Intelligence for Consumer Goods or CRM Analytics for Consumer Goods add-on licenses in your Salesforce organization. Additionally, assign the CRM Analytics Plus User permission set to your CG processing services user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Consumer Goods Cloud Trade Promotion Management for an additional cost in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

Admins configuring predictions require these permission sets:

- Use TPM Revenue Prediction Psl
- AI Accelerator User
- Scoring Framework Admin
- RI for CG Admin

Users executing predictions in promotions require these permission sets:

- UseTPMRevenuePrediction
- AI Accelerator User
- RI for CG User