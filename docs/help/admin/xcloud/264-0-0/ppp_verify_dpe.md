---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1c25e32bacca0d8c77c31155735d5350d606f1764aa3a8d44c8ad3bafcfc6c23
title: Verify the Data Processing Engine
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ppp_verify_dpe.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ppp_verify_dpe.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ab1a84ab06b1a0b4a32bf9511811c1982f0a5c4606a8a0db962eda8f95d33314
description: Penny Perfect Pricing uses the Data Processing Engine (DPE) to consolidate large volumes of ERP pricing conditions into optimized lookup tables.
products:
  - Manufacturing
release: "264"
---
# Verify the Data Processing Engine

Penny Perfect Pricing uses the Data Processing Engine (DPE) to consolidate large volumes of ERP pricing conditions into optimized lookup tables.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions in Manufacturing Cloud, Automotive Cloud, and Consumer Goods Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.ppp_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Confirm the editions, add-on licenses, and organization-level permissions required before you configure or use Penny Perfect Pricing.">required add-ons</a>.</td></tr></tbody></table>

1. From **Setup**, enter Data Processing Engine in the **Quick Find** box, and then select **Data Processing Engine**.
2. Locate the **External Pricing Key Value Consolidation** job definition and open it.
3. Click **Save**, and in the **Save As** dialog, keep the default **Name** and **API Name** (or adjust for your org), and click **Save** to create your org's copy of the job.
4. Open your saved job definition and verify that it displays as **Active**. If it isn't active, activate it.