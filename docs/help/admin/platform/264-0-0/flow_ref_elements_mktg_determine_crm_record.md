---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1273da543da6ecf98c112b517ba99409eef1cc3a8153c4f41b9b2fe1ff496f2c
title: Determine CRM Record for Individual Marketing Flow Element
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/flow_ref_elements_mktg_determine_crm_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.flow_ref_elements_mktg_determine_crm_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb8f9b849c34171450dc4aedad028b96c88c2c3b0d5fc6f5e81f68434eeeec98
description: Use the Determine CRM Record for Individual action element to find out if a person has a contact, lead, or prospect record. You can set up different paths for each situation and customize how you want to approach an individual depending on your existing records. For example, send specific emails based on whether the person is a lead or prospect, or update their contact record with new information.
products:
  - Flow Builder
  - Salesforce Platform
release: "264"
---
# Determine CRM Record for Individual Marketing Flow Element

Use the Determine CRM Record for Individual action element to find out if a person has a contact, lead, or prospect record. You can set up different paths for each situation and customize how you want to approach an individual depending on your existing records. For example, send specific emails based on whether the person is a lead or prospect, or update their contact record with new information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Marketing Cloud <strong>Growth</strong> or <strong>Advanced</strong> Edition</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: All editions supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;language=en_US" target="_blank">Data 360 edition availability</a></td></tr></tbody></table>

## Usage

In a segment-triggered flow, add the Determine CRM Record for Individual action to the flow canvas. You can configure the action to include paths for whether a contact, lead, or prospect record is found. You can also configure a path if none of those records are found.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-platform_automation-264-0-0-production-enus/c4fad361-2fdc-4ed0-830f-42cc9d963bfc/images/icon_note.png)

Note The Determine CRM Record for Individual action is available only for segment-triggered flows. Wait elements and actions like Send Email and Send SMS are unsupported on paths directly leading out from the action. You can add waits and actions after all of the paths meet.