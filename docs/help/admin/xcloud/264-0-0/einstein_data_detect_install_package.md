---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2adfbba5cc083fc6c8c142f1be1fd659237b1a3c5a445efec226f548ae908ede
title: Install and Configure the Data Detect Legacy-Managed Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/einstein_data_detect_install_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.einstein_data_detect_install_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 97308bc425058bf04032947114f2b135124e5f6da853a73b03ff2e2791b2cc6b
description: You can install the Data Detect legacy-managed package in production and sandboxes. After you install the package, configure access controls to make sure that users can access it.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Install and Configure the Data Detect Legacy-Managed Package

You can install the Data Detect legacy-managed package in production and sandboxes. After you install the package, configure access controls to make sure that users can access it.

### Required Editions

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note The Data Detect legacy-managed package is unavailable for Summer '26. If you enabled Data Detect legacy-managed package before Summer '26, it remains available in your Salesforce org. We recommend that you use the new Salesforce Data Detect app instead. The new Data Detect app is now part of the Shield app. See [Data Detect End of Support](https://help.salesforce.com/s/articleView?id=005132108&type=1&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and
                <strong>Developer</strong> Editions.
              </p>
              <p style="margin-bottom:0;">Requires the Salesforce Shield add-on subscription or
                the Data Detect add-on license.</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d195986e69">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d195986e69 ">To install managed packages:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d195986e69 ">Download AppExchange Packages</td>
          </tr>
        </tbody>
      </table>

Before installing the Data Detect managed package in production, make sure that My Domain is enabled.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note To configure session security for government cloud organizations, make sure to deselect **Lock sessions to the IP address from which they originated** in Session Settings. For more information on configuring Session Security Settings, visit [Salesforce Help](https://help.salesforce.com/s/articleView?id=xcloud.admin_sessions.htm&type=5&language=en_US).

1. Go to the installation URL for Data Detect managed package: https://sfdc.co/install-datadetect.
2. Follow the standard process for installing a managed package.
3. Make sure that users who require access to Data Detect managed package have the System Administrator user profile.
4. Give Data Detect managed package users write access to the objects that you want them to scan. Scans initiated by a user only include objects that the user has write access to.

#### See Also

- [My Domain](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_overview.htm&release=264.0.0&type=5 "Showcase your company’s brand with a customer-specific subdomain name in your Salesforce org URLs. With My Domain, you can include your company name in your URLs, for example, https://mycompany.my.salesforce.com. With these org-specific URLs, you can set up a custom login page, set a custom login policy, offer single sign-on, and allow users to log in with a social account. My Domain also allows you to work in multiple Salesforce orgs in the same browser at the same time.")
- [Install a Managed Package](https://help.salesforce.com/s/articleView?id=xcloud.distribution_installing_packages.htm&release=264.0.0&type=5 "Installing a managed package from AppExchange in your Salesforce org is straightforward. First, install the managed package, and then configure it for your environment and users.")