---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 605a86748ec140f7c8a4f034f5fafd66fc92720ef027955b60573f2c68f45a98
title: Considerations for Salesforce Contracts on Lightning Platform Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_considerations_lpp_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_considerations_lpp_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68ded76cd5eaa74650fbde8684617d3bb1cfa1f24e7ee7b224e206f225717db0
description: Lightning Platform Starter and Lightning Platform Plus licenses provide more limited object access than Core CRM licenses, and those restrictions carry over to Salesforce Contracts. Review these object-access limitations before you set up Salesforce Contracts for users with a Lightning Platform license.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Considerations for Salesforce Contracts on Lightning Platform Licenses

Lightning Platform Starter and Lightning Platform Plus licenses provide more limited object access than Core CRM licenses, and those restrictions carry over to Salesforce Contracts. Review these object-access limitations before you set up Salesforce Contracts for users with a Lightning Platform license.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Performance</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">To use Salesforce Contracts, you must have a Core CRM (Sales Cloud or Sales and Service Cloud), Lightning Platform Starter, or Lightning Platform Plus license. See <a href="https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities_lightning_platform_details.htm&amp;type=5&amp;language=en_US" target="_blank">Features Available with Lightning Platform Starter, Lightning Platform Plus, and Salesforce Platform Login Licenses.</a> Contact your Salesforce account executive for more information.</td></tr></tbody></table>

- All Lightning Platform license restrictions apply to Salesforce Contracts. Any object, feature, or permission restriction that applies to your Lightning Platform Starter or Lightning Platform Plus license also limits what you can do in Salesforce Contracts. For example, because these licenses don't provide access to the Quote, Opportunity, or Order objects, you can't create contracts from those records. Instead, create contracts directly on the Contract object. For the complete list of features included with each license, see [Features Available with Lightning Platform Starter, Lightning Platform Plus, and Salesforce Platform Login Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities_lightning_platform_details.htm&type=5&language=en_US).
- The Data True-Up feature isn't supported.