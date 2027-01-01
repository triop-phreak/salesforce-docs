---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0cffe0db4625f34d10cfdc3dd961adc622634e2672ee2e3427e48c0594b4122f
title: Schema Management Best Practices for Life Sciences Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_best_practices_schema_management.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_best_practices_schema_management.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 09ca2d6fab721cf96bc170dcbf571f2f47b61e1ff01ab4ecb61aec1a2dcf8507
description: Review schema management best practices gathered by Salesforce from partners, clients, and professional services. Adopt these insights for your own implementation.
products:
  - Life Sciences
release: "264"
---
# Schema Management Best Practices for Life Sciences Cloud

Review schema management best practices gathered by Salesforce from partners, clients, and professional services. Adopt these insights for your own implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Field Types

There are two types of fields on an object:

- Salesforce standard fields are delivered by Salesforce.com
- Customer custom fields are created for the customer implementation.

## API Naming Convention

Always implement the API naming convention agreed upon at the start of the project. The convention depends on the strategy chosen by the system architect. Keep it universal by adding the organization’s prefix or suffix to differentiate between Salesforce custom fields and customer-built custom fields.

Examples:

- OneEducation\_<client name>\_\_c
- License\_<client name>\_\_c

In the description section, identify the:

- Group that requested the field
- ISO codes of the countries
- Business Units
- Integrations using the field

## Organize Fields

Organize your fields by prefixing any unused custom field labels with “dep\_\[fieldname\] (Dep for 'Deprecated')

Examples:

- dep\_fax
- dep\_website

Salesforce sorts the fields by label name. Prefixing them moves them to the bottom of the list and out of your way. This makes it easier for you to manage the environment.

## Field Limitations

Understand the field limitations per object:

- The number of custom fields allowed per object varies according to your Salesforce edition. The Unlimited edition allows a maximum of 800 custom fields. To learn more, see [Custom Fields Allowed Per Object](https://help.salesforce.com/s/articleView?id=platform.custom_field_allocations.htm&type=5&language=en_US).
- You can designate up to 25 External ID fields per object. To learn more, see [Maximum number of External Ids per object or entity](https://help.salesforce.com/s/articleView?id=000385134&type=1&language=en_US).
- 25 roll-up summary fields are allowed. To learn more, see [Increase the maximum limit of a roll-up summary field](https://help.salesforce.com/s/articleView?id=000386702&type=1&language=en_US).
- Two master-detail and 40 relationship fields (master-detail plus lookup) are allowed per object To learn more, see [Increase the maximum relationships allowed per object](https://help.salesforce.com/s/articleView?id=000386135&type=1&language=en_US).