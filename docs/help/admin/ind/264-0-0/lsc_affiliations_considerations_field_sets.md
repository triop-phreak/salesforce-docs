---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 825ce3424c7670baa9ae69216c819928b78b9924c062c6020450fce086d5a845
title: Considerations for Affiliations Field Sets
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_affiliations_considerations_field_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_affiliations_considerations_field_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f77547fb7deaaf556261be2f016a6eb7922001ffa6cdcf62c4b3bd38c4753b97
description: Make sure your implementation is successful by reviewing the considerations for affiliation field sets. These field sets directly control the appearance and functionality of the affiliation views, such as the columns in the table view and the filters in the network view. Understanding these limitations beforehand helps you tailor the experience for your users.
products:
  - Life Sciences
release: "264"
---
# Considerations for Affiliations Field Sets

Make sure your implementation is successful by reviewing the considerations for affiliation field sets. These field sets directly control the appearance and functionality of the affiliation views, such as the columns in the table view and the filters in the network view. Understanding these limitations beforehand helps you tailor the experience for your users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

## Provider Affiliation Unique Field Set

Keep these limitations in mind for the Provider Affiliation Unique Field Set:

- Fields from the Provider Affiliation object are supported.
- In addition to the default Account and Related Account fields, you can add up to five more fields.
- One multi-select picklist field is supported.
- Text area fields aren’t supported.

## Provider Affiliation Product Filters Field Set

For the Provider Affiliation Product Filters Field Set, only single-select picklist and checkbox fields are supported.

#### See Also

- [_Salesforce Help:_ Define a Field Set](https://help.salesforce.com/s/articleView?id=ind.os_define_a_field_set_180444.htm&language=en_US)