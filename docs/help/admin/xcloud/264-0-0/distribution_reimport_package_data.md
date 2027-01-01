---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 1517f91cc49fbfa5237afe06b3b0d6cb741adf7253ed681c2ddb06a1eb06cd7a
title: Import Package Data After Uninstalling a Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/distribution_reimport_package_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.distribution_reimport_package_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1e4a620d3f0dea93dd8eb0fca867f433a852aca23a14fb7406c6ba89e508a045
description: When you uninstall a package, Salesforce automatically creates an export file containing the package data as well as any associated notes and attachments. If you choose to install the package again, you can import this data.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Import Package Data After Uninstalling a Package

When you uninstall a package, Salesforce automatically creates an export file containing the package data as well as any associated notes and attachments. If you choose to install the package again, you can import this data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic (not available in all orgs)) and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d199651e81">User Permissions Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d199651e81 ">To import package data:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d199651e81 ">The permissions required to use the import
            tool you choose, such as the import wizard or Data
            Loader.</td>

        </tr>
      </tbody>
    </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_important.png)

Important Where possible, we changed noninclusive terms to align with our company value of Equality. We maintained certain terms to avoid any effect on customer implementations.

To import your AppExchange package data, use one of the following tools that’s available for your Edition:

- For Group Edition, use the appropriate import wizard.
- For Professional Edition, use the appropriate import wizard or any compatible Salesforce ISV Partner integration tool.
- For Enterprise, Developer, Performance, and Unlimited Edition, use Data Loader.

## Considerations for Importing Package Data

- Salesforce converts date fields into date/time fields upon export. Convert the appropriate fields into date fields before you import.
- Salesforce exports all date/time fields in Greenwich Mean Time (GMT). Before importing these fields, convert them to the appropriate time zone.
- The value of auto number fields might be different when you import. To retain the old values, create a new custom auto number field on a custom object before importing the data.
- Salesforce updates system fields such as Created Date and Last Modified Date when you import. To retain the old values for these fields, contact Salesforce support.
- Relationships aren’t included in the export file. Recreate any master-detail or lookup relationships after importing your data.
- Record type IDs are exported but not the record type name.
- Field history isn’t exported.
- Recreate any customizations that you made to the package after installation.

#### See Also

- [View Installed Package Details](https://help.salesforce.com/s/articleView?id=xcloud.distribution_package_detail.htm&release=264.0.0&type=5 "View key details about a package installed from AppExchange, such as the number of custom apps, tabs, and objects that it uses. You can also assign licenses to users, uninstall the package, and purchase the package.")
- [Manage Installed Packages](https://help.salesforce.com/s/articleView?id=xcloud.distribution_managing_packages.htm&release=264.0.0&type=5 "Manage packages installed in your Salesforce org, including assigning licenses to users, uninstalling packages, and exporting package data.")