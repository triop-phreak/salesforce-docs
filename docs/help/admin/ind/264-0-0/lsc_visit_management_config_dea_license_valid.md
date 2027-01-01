---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f0501e80ac4424b9bc4c552f1e64af9bfbf07b18033a102d2158d7e193b50433
title: Configure DEA License Validation
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_visit_management_config_dea_license_valid.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_visit_management_config_dea_license_valid.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a02899227f6abed6322e258bc5ee3357cfe9d2875740984c44d18f12ee2921f1
description: Configure Drug Enforcement Administration (DEA) license validation to verify that healthcare professionals can compliantly receive controlled substances.
products:
  - Life Sciences
release: "264"
---
# Configure DEA License Validation

Configure Drug Enforcement Administration (DEA) license validation to verify that healthcare professionals can compliantly receive controlled substances.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: Lightning Experience</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d84243e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84243e72 ">Create and manage business license records, product data, and custom labels:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84243e72 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d84243e72 ">Access the Admin Console to enable license validation and generate the metadata
              cache:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d84243e72 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Make sure that this data is set up.

- Create business license records for your accounts with **Compliance Scope**set to Address. Make sure to populate the **Contact Point Address** and **License Number**.
- For controlled substance products, select **Controlled Substance** on the appropriate life science marketable product records.

1. From the App Launcher, find and select **Life Sciences Commercial**.
2. Select **Admin Console**, and then select **License Management**.
3. Select **DEA Number Setup**.
4. Enable DEA license validation.
    
    A license is valid if a record matches the account's selected contact point address and the validation formula evaluates to true.
    
    Licenses are validated during signature capture, document ID capture, or visit submission.
5. If needed, rename the **DEA** label.
    1. From Setup, search for and select **Custom Labels**.
    2. Locate the label for DEA licenses, select the label name, and select **New Local Translations/Overrides** to define a new value.
6. Generate the metadata cache. See [Generate Metadata Cache](https://help.salesforce.com/s/articleView?id=ind.lsc_mobile_app_setup_generate_metadata_cache.htm&release=264.0.0&type=5 "Sync your configuration changes to the Life Sciences Cloud Mobile app by generating a metadata cache. This generated metadata cache includes object schemas and metadata definitions that the mobile app stores locally to support both online and offline modes. Generate a new metadata cache whenever you update Lightning record pages, page layouts, object or schema changes, new or modified feature settings, or permission updates.").