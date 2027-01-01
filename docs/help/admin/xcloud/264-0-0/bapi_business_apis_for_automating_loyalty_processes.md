---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 078f70afc44fb7f2584b44c5da2bf2b7eeaffeab96d81af56ea43ecfee152bad
title: Business APIs for Automating Loyalty Processes
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/bapi_business_apis_for_automating_loyalty_processes.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.bapi_business_apis_for_automating_loyalty_processes.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef21af6597f836141d09d385a2a1658246e7080da45f9e32a5e066ca827e1641
description: Use Business APIs to integrate external systems with Loyalty Management for performing everyday processes of your loyalty program, such as updating member details, crediting points, or issuing vouchers.
products:
  - Loyalty Management
release: "264"
---
# Business APIs for Automating Loyalty Processes

Use Business APIs to integrate external systems with Loyalty Management for performing everyday processes of your loyalty program, such as updating member details, crediting points, or issuing vouchers.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in&nbsp;<strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, <strong>Unlimited</strong>, and&nbsp;<strong>Developer</strong>&nbsp;Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Orgs that have the B2C - Loyalty, B2C - Loyalty Plus, B2B - Loyalty, Loyalty Management - Growth, or Loyalty Management - Advanced license enabled</td></tr></tbody></table>

Loyalty Management comes with these types of Business APIs:

Configurable APIs

Use this API type to create processes from loyalty program process templates and to extend the processes based on your requirements.

Static APIs

Use this API type to process simple tasks, such as to view member details, to redeem vouchers, and to enroll members. These APIs are used out of the box.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-loyalty_management-264-0-0-production-enus/ec3073df-59b1-4293-a48d-b2ac25ce9914/images/icon_important.png)

Important You can execute 500,000 Post requests and 500,000 Get requests per hour for the Loyalty Management Business APIs.