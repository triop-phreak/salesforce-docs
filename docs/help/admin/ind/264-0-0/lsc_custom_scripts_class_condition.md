---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 29ecf1ea89cac8cff87553cd6c48c7631bd7511274ea5062d646b528ba28ed34
title: Condition Class
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_custom_scripts_class_condition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_custom_scripts_class_condition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8375954006c54e8c72b0fe406c79fd7ab73d4caeeb1755a796325a3f59e5f508
description: An abstract class that serves as the foundation for all conditions and lacks a concrete implementation.
products:
  - Life Sciences
release: "264"
---
# Condition Class

An abstract class that serves as the foundation for all conditions and lacks a concrete implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_important.png)

Important

Don’t use the Condition class directly. Instead, use the predefined classes that extend the Condition class. Provide an instance of a Condition subclass as a parameter for the ConditionBuilder. The ConditionBuilder then uses the Condition subclass to construct the WHERE clause part of the query.

## getRequiredFields()

Returns an empty object.

## toSoql()

Returns an empty string.