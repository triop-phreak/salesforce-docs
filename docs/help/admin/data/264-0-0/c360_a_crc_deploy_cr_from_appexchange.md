---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f888336c952231608acd42c12f91ae497a749e6e0a69bc4a9b43f71151e9ba59
title: Deploy a Clean Room from an AppExchange Package
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_crc_deploy_cr_from_appexchange.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_crc_deploy_cr_from_appexchange.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 540b1312c6f3bc407c9dedc87d985e4dde5fe7e5b10ebf11df48b3d71a75e431
description: To initiate a collaboration with a provider, install a clean room package from AppExchange and deploy it in Data 360 .
products:
  - Data 360
release: "264"
---
# Deploy a Clean Room from an AppExchange Package

To initiate a collaboration with a provider, install a clean room package from AppExchange and deploy it in Data 360 .

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> Edition (home org)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">You can’t receive or accept collaboration invitations in Developer Edition.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d129385e67">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d129385e67 ">To install a clean room package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d129385e67 ">
              <p>System admin profile OR </p>
              <p style="margin-bottom:0;">Data Cloud Architect permission set</p>
            </td>

          </tr>
        </tbody>
      </table>

1. In AppExchange, locate the package.
2. Install the package for all users.
3. In Data Cloud Setup, [deploy the data kit components](https://help.salesforce.com/s/articleView?id=data.c360_deploy_data_kit_components.htm&release=264.0.0&type=5 "After you create and install a standard data kit in a managed package, you can deploy package components such as data streams, batch data transforms, calculated insights, and data graphs from Data 360 with Package Manager in your target org.").