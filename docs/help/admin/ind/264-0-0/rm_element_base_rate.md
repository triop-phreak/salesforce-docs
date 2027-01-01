---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 152929dc987ff5ae2d0e7c89178190273cb92564b85d07894be20c7add97f25a
title: Base Rate
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/rm_element_base_rate.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.rm_element_base_rate.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ee8cdaa5ce99552dbf56aebdeaaf826e02262ab57995e602f97272b1a262ded1
description: To calculate the base rate of a usage resource based on the rate card type, use the Base Rate element.
products:
  - Revenue Cloud
release: "264"
---
# Base Rate

To calculate the base rate of a usage resource based on the rate card type, use the Base Rate element.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Advanced license</a></td></tr></tbody></table>

An organization can have different rates for the same resource based on a customer’s consumption. They can track these rates by using rate cards. The Base Rate element can track the resource rates entered into rate cards.

- **[Base Rate Variables](https://help.salesforce.com/s/articleView?id=ind.rm_element_base_rate_variables.htm&release=264.0.0&type=5)**  
    To monitor rates, use the RateManagementContext context definition and associate the Base Rate element with the Rate Card Entries lookup table.
- **[Add the Base Rate Element](https://help.salesforce.com/s/articleView?id=ind.rm_element_add_base_rate_element.htm&release=264.0.0&type=5)**  
    Here’s how you can add the Base Rate element to your rating procedure.