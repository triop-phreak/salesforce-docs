---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f035e89d4c668a1ce240f02fa33c85a861478208bab6d22492b0d36087b8a5b0
title: Configure Installed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/distribution_configuring_packages.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.distribution_configuring_packages.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b72a0a4c56dc3ca794bf798befd428ff9dcbb6518d627e88f996520459f64c5b
description: Many components have an isDeployed attribute that controls whether they’re available for end users. After installation, all components are immediately available. Before making the package available to your users, make any necessary changes for your implementation.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Configure Installed Packages

Many components have an `isDeployed` attribute that controls whether they’re available for end users. After installation, all components are immediately available. Before making the package available to your users, make any necessary changes for your implementation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (not available in all orgs)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d138791e77">User Permissions
            Needed</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d138791e77 ">To install packages:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d138791e77 ">Download AppExchange Packages</td>

        </tr>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d138791e77 ">To configure installed packages:</td>

          <td class="slds-cell-wrap" style="vertical-align:top;" headers="d138791e77 ">Customize Application</td>

        </tr>
      </tbody>
    </table>

Yes, all packages are customizable. However, to ensure compatibility with future versions, some aspects of managed packages can't be changed. To understand which components are editable in a managed package, see [Components Available in Managed Packages](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/packaging_packageable_components.htm) in the Second-Generation Managed Packaging Developer Guide.

#### See Also

- [Extend Your Org with AppExchange Packages](https://help.salesforce.com/s/articleView?id=xcloud.distribution_installed_packages.htm&release=264.0.0&type=5 "Extend the power of Salesforce with AppExchange solutions. You can find solutions that help employees across roles, departments, and industries do their jobs more effectively and efficiently. These solutions impact people in ways both small and large, automating tasks, consolidating information and systems, and more closely integrating systems with Salesforce.")
- [Tradeoffs and Limitations of Shield Platform Encryption](https://help.salesforce.com/s/articleView?id=xcloud.security_pe_considerations.htm&type=5&language=en_US)