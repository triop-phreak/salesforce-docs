---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8cf2b1b8425c628be798e1252d5ea745ffde4f4b0080b0d587212948ea679f03
title: Field-Level Security Configuration for Account Address
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_account_address_configure_field_level_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_account_address_configure_field_level_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 731f2a5d9aa8465cbe40a074eefdfaa060ca13e712e333b2878e77bab3b270b1
description: For your users to create and manage account addresses, grant them access to the Parent field on the Contact Point Address object for all relevant profiles.
products:
  - Life Sciences
release: "264"
---
# Field-Level Security Configuration for Account Address

For your users to create and manage account addresses, grant them access to the Parent field on the Contact Point Address object for all relevant profiles.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

On the Contact Point Address object, set the access level of the Parent field to Visible. Make this change for all relevant user profiles. See [Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&language=en_US).