---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60ab3062b0d3facd8643ecd333c6035fe403a7b8e76b571dbfc5e876c683ad23
title: Install the AppExchange Application for Account Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/pardot_sf_connector_setup_install_package.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.pardot_sf_connector_setup_install_package.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 08c62f25404c7b518605347b61279d1e5df6e59a5fafd1612870ba4670a3b588
description: Before setting up your Salesforce connector, install the Account Engagement (Pardot) AppExchange package in your Salesforce org.
products:
  - Marketing
  - Marketing Cloud Account Engagement
release: "264"
---
# Install the AppExchange Application for Account Engagement

Before setting up your Salesforce connector, install the Account Engagement (Pardot) AppExchange package in your Salesforce org.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d58945e47">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d58945e47 ">To install the Pardot package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d58945e47 ">Download AppExchange Packages (in Salesforce)</td>

          </tr>
        </tbody>
      </table>

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-pardot-264-0-0-production-enus/864e67ce-192a-4d97-89ab-8d51fa12721d/images/icon_important.png)

Important Don’t install the package directly from AppExchange. You must install the package as described here.

1. Get the [installation link](http://www2.pardot.com/notes/pardot-appexchange-package-download-and-release-notes/).
    
    This package updates your Salesforce org with a custom application, custom tab, and custom fields under leads and contacts. To display all fields, modify your view.
2. Review actions, and click **Install**.
3. On Step 2 of the install wizard (Choose security level), select **Grant access to admins only**.