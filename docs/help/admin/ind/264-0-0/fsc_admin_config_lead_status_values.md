---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: abcc6e6a560ae82e59937bfddfe3997f7d2817dceb257df6352ba50e030918d0
title: Add Lead Status Picklist Values for Financial Services
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_config_lead_status_values.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_config_lead_status_values.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 45dd9e4e22744e1f1e9c7687ae52068e2849f2089127a7c33750bedd38bc05a7
description: To help users track their leads, add picklist values to the Lead Status field.
products:
  - Financial Services
release: "264"
---
# Add Lead Status Picklist Values for Financial Services

To help users track their leads, add picklist values to the Lead Status field.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

1. From Setup, open **Object Manager**, then **Lead**, and select **Fields & Relationships**.
2. Select **Lead Status**.
3. If the picklist values Working - Contacted and Nurturing - Contacted aren’t present.
    1. Click **New**.
    2. For the label and API name, enter Working - Contacted.
    3. Save your changes.
    4. Add the Nurturing - Contacted picklist value by repeating these steps.
4. Configure the picklist values.
    1. From Setup, enter Lead Processes in the Quick Find box, and then select **Lead Processes**.
    2. Click **Lead process**.
    3. If they aren't present, add Unqualified, New, Working - Contacted, Nurturing - Contacted, and Qualified (Converted) from Available Values to Selected Values.
    4. If it isn't set, select **New** as the default value.
    5. Save your changes.