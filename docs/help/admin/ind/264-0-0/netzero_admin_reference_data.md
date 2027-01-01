---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a3e0d1ec3cdae78d96ebc351e5ae3958775df1b446ea3fd2a11ca52f0fa78219
title: Manage Reference Data In Net Zero Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_admin_reference_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_admin_reference_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a8d11a29f523f25cb7716c30e8c885b90b20707aeb50863e3df2953d200fdbc1
description: To accurately account for carbon emissions, Net Zero Cloud offers emissions factors datasets from standard sources that are included with your Net Zero Cloud license and paid listings of emissions factors datasets from providers on the Net Zero Marketplace.
products:
  - Net Zero
release: "264"
---
# Manage Reference Data In Net Zero Cloud

To accurately account for carbon emissions, Net Zero Cloud offers emissions factors datasets from standard sources that are included with your Net Zero Cloud license and paid listings of emissions factors datasets from providers on the Net Zero Marketplace.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

Your Net Zero Cloud license includes reference data from the U.S. Environmental Protection Agency (EPA), U.S. Energy Information Administration (EIA), International Energy Agency (IEA), UK Department for Energy Security and Net Zero (formerly known as the Department for Business, Energy & Industrial Strategy), Greenhouse Gas (GHG) Protocol, U.S. Bureau of Labor Statistics (BLS), and electricityMap. Because reference data can vary due to different factors, such as regions, you can use other sources to get reference data that’s more accurate for your specific energy consumption. You can select the included reference datasets or purchase additional datasets from Net Zero Marketplace. Some datasets are integrated with Net Zero Cloud and some you have to upload to Net Zero Cloud using a CSV file.

Net Zero Cloud is flexible and non-prescriptive for managing reference data and emissions factors. Check the accuracy of the factors, and modify them or add your own to suit your organization. Limit user access to add, change, or delete data as needed. Determine which emissions factors to apply, because Net Zero Cloud doesn’t assume which factor to use in a calculation.

Use of third-party datasets can be subject to certain terms and conditions (see [Salesforce Notices and License Information](https://www.salesforce.com/content/dam/web/en_us/www/documents/legal/misc/salesforce-notices-and-license-information.pdf)). For more information, see the [Trust and Compliance site](https://trust.salesforce.com/en/trust-and-compliance-documentation/salesforce-services/).

- **[Which Reference Data to Load?](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_what_reference_data_to_load.htm&release=264.0.0&type=5)**  
    Use the reference datasets from standard environmental bodies to convert your energy consumption data into reportable carbon numbers. As reference data can vary with factors such as region, you can use the published sources or other sources to get reference data that’s most accurate for your specific energy consumption.
- **[Upload Emissions Factors Datasets into Net Zero Cloud](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_load_new_dataset_version.htm&release=264.0.0&type=5)**  
    Net Zero Cloud supports emissions factors that are either free and provided out of the box (OOTB) by Salesforce, or emissions factors available for purchase from providers on the Net Zero Marketplace. For purchased emissions factors, the loading steps are the same after you pay the invoice.
- **[View Current Dataset Version Details](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_view_current_dataset_versions.htm&release=264.0.0&type=5)**  
    View the current version of the emissions factors loaded for each reference dataset.
- **[Update an Emissions Factor Dataset](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_reload_dataset.htm&release=264.0.0&type=5)**  
    Update your existing reference dataset to a new version. This process overwrites data in fields in existing emissions factors for the selected dataset. If you don’t want these records updated, lock the reference data record. It’s recommended to enable history tracking for emissions factors.
- **[Grant View Access to Dataset Load History](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_set_organization_wide_sharing_defaults.htm&release=264.0.0&type=5)**  
    Set up organization-wide sharing settings for the Reference Data Load Log object so that all your users can view the dataset load history from any other user.
- **[Other Available Reference Data Sources](https://help.salesforce.com/s/articleView?id=ind.netzero_admin_other_ref_data_sources.htm&release=264.0.0&type=5)**  
    As reference data can vary with factors such as regions, you can use other sources to get reference data that’s more accurate for your specific energy consumption. Due to licensing restrictions, the reference datasets included with Net Zero Cloud doesn’t include all data sources. You can download or purchase such reference datasets from other providers and then upload to Net Zero Cloud.

#### See Also

- [Field History Tracking](https://help.salesforce.com/s/articleView?id=xcloud.security_field_history_tracking.htm&type=5&language=en_US)