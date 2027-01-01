---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a08574d12446913da8081750c4986bc677f85216f85ac90b521790f101361f8f
title: Consumption Management Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/um_key_objects_in_consumption_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.um_key_objects_in_consumption_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c81a81a942858257629c74c6c31eab9be201d342fbabcd80015364b4e6a40167
description: Usage Management creates certain object records that the Consumption Management process uses to track and manage the grant consumption. You can use these records to view and understand how the process manages the provided grants.
products:
  - Revenue Cloud
release: "264"
---
# Consumption Management Records

Usage Management creates certain object records that the Consumption Management process uses to track and manage the grant consumption. You can use these records to view and understand how the process manages the provided grants.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;type=5&amp;language=en_US" target="_blank">the Revenue Cloud Billing license</a></td></tr></tbody></table>

 
| OBJECT | DESCRIPTION |
| --- | --- |
| Usage Entitlement Account | A usage entitlement account is a customer instance of the purchased product. Usage Management creates this record after an order is assetized. The object record includes the billing cycle details for the product, such as billing frequency, billing day of the month, start and end date of billing period and the service. A usage entitlement account has individual usage entitlement buckets for each usage resource. |
| Usage Entitlement Bucket | A usage entitlement bucket represents a wallet that records the credits and debits of a usage resource. If grants are rolled over or renewed, units are added to the bucket balance. When the customer consumes the usage resource, units are debited from the bucket balance. |
| Usage Entitlement Entry | A usage entitlement entry represents a transaction entry that records each credit and debit entry for the usage entitlement bucket. |
| Transaction Usage Entitlement | A transaction usage entitlement stores information about how grants are tracked and managed. The object record includes the associated usage grant rollover policy, usage grant refresh policy, drawdown order in which the grant consumption is debited, and other details. |