---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d427ae3f982853592397450840b51ab96fea27fcdb96e2676e5f6bdd8c396044
title: Tips for Mass Updating Addresses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/data_updateaddresses_tips.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.data_updateaddresses_tips.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 80834408c009269f447122eb5b4cade0d17e6f1b7616aa59d35103710a20943d
description: To save time and ensure that your filter settings are up-to-date, use these tips when you mass update country/territory and state/province information in existing address fields.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Tips for Mass Updating Addresses

To save time and ensure that your filter settings are up-to-date, use these tips when you mass update country/territory and state/province information in existing address fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except for <strong>Database.com</strong>.</td></tr></tbody></table>

- Update countries and territories first, and then update states or provinces within that newly standardized country or territory value.
- Use the mass updating address tool to convert inconsistent address formats to one international standard, such as ISO codes. For a list of ISO codes, see the [International Organization for Standardization](http://www.iso.org) website.
- Use the mass updating tool regularly to cleanse your address data of inconsistent values created by users or via import, sync, or the Lightning Platform API.
- You can manually create any country/territory or state/province value or import or sync via the Lightning Platform API. Address values are not validated when created.
- Update filter conditions to reflect address updates. For example, if you change “United States” to “US,”, assignment rules, Web-to-Lead, Web-to-Case, Email-to-Case, and On-Demand Email-to-Case continue to use “United States” unless updated.

#### See Also

- [Mass Update Addresses](https://help.salesforce.com/s/articleView?id=xcloud.data_updateaddresses.htm&release=264.0.0&type=5 "When your data is consistent, your reports and related metrics are more accurate and easier to understand. For example, having different abbreviations for a country/territory or state can skew your data. To make your addresses consistent, you can update country/territory and state/province information in existing fields at one time.")