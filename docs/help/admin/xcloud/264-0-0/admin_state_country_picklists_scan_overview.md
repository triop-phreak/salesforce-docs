---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 019104b4534c919606a3b235342292a5f30a54d1cc76cf47142c030b14e07492
title: Prepare to Scan State, Country, and Territory Data and Customizations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/admin_state_country_picklists_scan_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_scan_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0e6c0396872bb1f5e8c92532df0acdeee18b21093e2d0fd66897616ca0e1d844
description: Before switching from text-based state and country/territory fields to standardized state and country/territory picklists, scan your org to see how the change affects it. This discovery process shows you where and how state, country, and territory data appears in your org. The process also shows where this data is used in customizations, such as list views and reports. After you’ve analyzed the scan results, you can plan to convert your data, update your customizations, and turn on state and country/territory picklists.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Prepare to Scan State, Country, and Territory Data and Customizations

Before switching from text-based state and country/territory fields to standardized state and country/territory picklists, scan your org to see how the change affects it. This discovery process shows you where and how state, country, and territory data appears in your org. The process also shows where this data is used in customizations, such as list views and reports. After you’ve analyzed the scan results, you can plan to convert your data, update your customizations, and turn on state and country/territory picklists.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions except Database.com</td></tr></tbody></table>

Every org’s discovery process is unique. For some orgs, transitioning from state and country/territory text fields to standardized picklists is straightforward and manageable. However, if state and country/territory metadata is used extensively throughout an org, the transition can be a complicated and time-consuming process. Salesforce recommends that you scan your org early and often so that you can transition smoothly to the new lists. Keep these recommendations and considerations in mind.

- Scanning doesn’t convert data or fix your customizations. Convert your data separately, and update your customizations individually.
- You can continue to work normally in your org during the scan.
- The scanning process identifies affected managed packages but doesn’t provide a mechanism for addressing packaging issues.
- Scanning doesn’t find formulas that include state and country/territory metadata.
- You can’t use display values in validation rules or workflow rules that use comparison formula functions. If your validation or workflow rules on state or country/territory fields use `BEGINS`, `CONTAINS`, `ISCHANGED`, or `REGEX`, use `ISPICKVAL` with state and country/territory code values in your comparison functions.
- Scanning doesn’t find personal list views and reports that use state and country/territory metadata. Individual users must update those customizations themselves.
- Converted leads aren’t scanned. State, country, and territory values aren’t updated on converted lead records when you enable state and country/territory picklists.
- Scan your org multiple times. After you update a customization, rescan to make sure that your changes fixed the problem and didn’t create new ones.

#### See Also

- [Scan State and Country/Territory Data and Customizations](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklist_scan_metadata.htm&release=264.0.0&type=5 "Scanning an organization for text-based state and country values reveals where and how text-based state and country data appears in existing records.")
- [Let Users Select States, Countries, and Territories from Picklists](https://help.salesforce.com/s/articleView?id=xcloud.admin_state_country_picklists_overview.htm&release=264.0.0&type=5 "State and country/territory picklists let users select states, countries and territories from predefined, standardized lists, instead of entering state and country/territory data into text fields. State and country/territory picklists offer faster and easier data entry. They help to ensure cleaner data that can be harnessed for other uses—in reports and dashboards, for example. They protect data integrity by preventing typos, alternate spellings, and junk data—even in records updated through the API.")