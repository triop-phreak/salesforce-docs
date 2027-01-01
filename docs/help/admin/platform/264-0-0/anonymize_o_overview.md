---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5e49eb9f36dfd797cf6a7b267a4a82ed1473969cb7df1fb5a399eaa929ef3a4d
title: Protect the Privacy of Sandbox Data with Anonymize
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/anonymize_o_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.anonymize_o_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ba38ca928ee65840596b3bb7eb175e5b5fe9442a5e7ed6f9ef93aafe4da823c1
description: Maintain data privacy and regulatory compliance when sharing sandbox data with other product teams for development, testing, or training. Gain stakeholder trust by protecting sensitive, classified, and personal identifier information with Anonymize.
products:
  - Salesforce Platform
release: "264"
---
# Protect the Privacy of Sandbox Data with Anonymize

Maintain data privacy and regulatory compliance when sharing sandbox data with other product teams for development, testing, or training. Gain stakeholder trust by protecting sensitive, classified, and personal identifier information with Anonymize.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with the Salesforce Data Mask managed package (Legacy) add-on license.</td></tr></tbody></table>

Anonymizing data reduces the risk of data breaches and helps your company adhere to regulations. Disguise data by applying an anonymization template that you create. Templates define the object fields you want to mask, based on the selected data replacement treatment that's available for each field type. There are two ways to anonymize data. Standalone anonymization uses a selected template to anonymize the data of a specific sandbox. Anonymizing data as part of seeding uses a selected template to anonymize the seeding source's data before it's seeded into a sandbox.

Mask object field values, such as name and street address, with custom replacement values that you define. For example, mask a phone number by appending a prefix, suffix, or both to all or part of the number. You can also use templates to populate empty fields with unique synthetic data.

#### See Also

- [Anonymize](https://help.salesforce.com/s/articleView?id=platform.anonymize_o.htm&type=5&language=en_US)