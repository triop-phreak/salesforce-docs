---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c8afb7ec5c46ae35cbe3ae6305384e12792cf70ddeacce25e7e0bb5657e12835
title: Context Service Flow Example
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/context_service_flow_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.context_service_flow_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7e20260a0e02b4fd7189d82417e215a62d6a148aacd368fa79e93163c97f718d
description: To begin using Context Service, set up the system to supply relevant data required by the procedure at both design time and run time.
products:
  - Manufacturing
release: "264"
---
# Context Service Flow Example

To begin using Context Service, set up the system to supply relevant data required by the procedure at both design time and run time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Developer</strong>, <strong>Enterprise</strong>, <strong>Professional</strong>, and <strong>Unlimited</strong> editions for Industries clouds where Context Service is enabled</td></tr></tbody></table>

- Configure a canonical structure to define a relationship between your nodes and their attributes.
- Define tags that enable all the processes in your application to consume and return data from the context definition.
- Map your nodes and attributes to the correct input data source so that your context definition is consuming the right data. Data here represents Salesforce objects or custom objects and their fields.

![Context Service Flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-context_service-264-0-0-production-enus/98e3c90f-e5ea-47f2-aa45-1ba51f832495/context_service/images/context_service_flow_example.png)