---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0275d0340e97972b327f891078d1d6f7f1c26cbd8bc5a7a9fde36f7e88d3fb7
title: Design, Build, and Activation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/approvals_design_build_activation.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.approvals_design_build_activation.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15bbe9a4f61528fb7fd86691a05cb665fb80712c5c2adefeac0807c921a9c43a
description: This section covers rules, constraints, and errors you might encounter while designing, building, and activating your approval processes.
products:
  - Revenue Cloud
release: "264"
---
# Design, Build, and Activation

This section covers rules, constraints, and errors you might encounter while designing, building, and activating your approval processes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions where Advanced Approvals is enabled</td></tr></tbody></table>

## Activating a Flow

You can’t activate an approval flow that has validation errors. Errors are listed on the Flow Builder Error tab.

## Create, Update, and Delete Operations

You can’t use the sObject APIs to perform create, update, and delete (CUD) operations on a standard field for an approval object. Instead, update approval records using the available invocable actions or by designing alternate flows. However, you can use the APIs to update custom fields.

## Apex Trigger Update Restriction

All triggers must be updated to avoid any create, update, and delete operations on standard approval fields, as these operations will fail. However, you can use triggers to update custom fields.