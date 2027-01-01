---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac76fc8bceb22bff8dd1b257c83b5df97c42ac69cb55c738a38353d1554c1a89
title: Create Benefit Action
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/create_benefit_action.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.create_benefit_action.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 44235311cf3fa7a9c3842cfb5626053d334e276c462fed862d48aa3df1d0b814
description: Define the action to execute when a benefit is assigned to a member.
products:
  - Loyalty Management
release: "264"
---
# Create Benefit Action

Define the action to execute when a benefit is assigned to a member.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled</td></tr></tbody></table>

1. From Setup, in the Quick Find box, enter **Benefit**, and then select **Benefit Actions**.
2. Click **New**.
3. Provide the following details, and then save the changes.
    
     
    | Field | Description |
    | --- | --- |
    | Name | Enter the name of the benefit action. |
    | Description | Enter the description for the benefit action. |
    | Process Type | Select the **Loyalty** process type. |
    | Flow Definition | Select the flow required to execute the Benefit Action. |
    | Allow Benefit Update | Determines if the Benefit Action has to be executed on update to the Member Benefit record. The flow associated with the benefit executes based on the status of the Member Benefit. |
    | Allow Benefit Expiration | Determines if the Benefit Action must be executed on expiration of the Member Benefit. The Flow associated with the benefit executes based on the Status of the Member Benefit. |
    | Active | To activate the Benefit Action, select active. |