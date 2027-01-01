---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6425cf551e58e19c3ca6c7aa2a77328f06909f2e6713916aee0465a3566da9db
title: Create a Procedure Plan to Determine the Pricing Calculation Schema
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/ppp_create_procedure_plan.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.ppp_create_procedure_plan.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98a2d9e7003a69a7af8b74299d8a8819248aa3ca79ff72bd97e80de183cd3095
description: Configure the schema determination engine that maps order pricing type and Internal Organization Unit to a Calculation Schema in Penny Perfect Pricing.
products:
  - Manufacturing
release: "264"
---
# Create a Procedure Plan to Determine the Pricing Calculation Schema

Configure the schema determination engine that maps order pricing type and Internal Organization Unit to a Calculation Schema in Penny Perfect Pricing.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions in Manufacturing Cloud, Automotive Cloud, and Consumer Goods Cloud, with <a href="https://help.salesforce.com/s/articleView?id=xcloud.ppp_editions_permissions.htm&amp;release=264.0.0&amp;type=5" title="Confirm the editions, add-on licenses, and organization-level permissions required before you configure or use Penny Perfect Pricing.">required add-ons</a>.</td></tr></tbody></table>

Determine the correct pricing procedure for an order by configuring a Procedure Plan. The Procedure Plan acts as the schema determination engine, specifying exactly which Calculation Schema runs based on order pricing type and Internal Organization Unit.

1. From **Setup**, in the **Quick Find** box, enter **Procedure Plan Definitions**, and then select **Procedure Plan Definitions**.
2. Click **New**, and complete the New Procedure Plan Definition dialog: enter a Title and Developer Name, select a Process Type (for example, Default), optionally select a Subtype and Primary Object, select a Context Definition, and optionally enter a Description. Click **Save**.
3. Open the newly created procedure plan definition record.
4. Configure context mapping to read and write data from mapped objects as necessary.
5. Specify determination mapping parameters:
    
    - Sales Organization / Internal Organization Unit
    - Pricing Calculation Schema
    - Order Pricing Type _(Standard or Contract)_
6. Click **Save**, and then click **Activate** to enable the procedure plan definition.