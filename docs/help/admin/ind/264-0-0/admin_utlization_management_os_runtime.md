---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: df684dc35164c9611d53d9190b8bec33ea13619165888c670f721617bb0a74c6
title: Configure Omnistudio Settings for Utilization Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_utlization_management_os_runtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_utlization_management_os_runtime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7f6511ce33f6dd8a87c52a8daf4c50eb7419356a717e59d6594051c290b0e5f1
description: To seamlessly run authorization-related Omniscripts in Health Cloud, disable the Managed Package Runtime setting and enable the OmniStudio Metadata setting.
products:
  - Health
release: "264"
---
# Configure Omnistudio Settings for Utilization Management

To seamlessly run authorization-related Omniscripts in Health Cloud, disable the Managed Package Runtime setting and enable the OmniStudio Metadata setting.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d29243e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29243e66 ">To enable OmniStudio Runtime Settings and OmniStudio Metadata:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29243e66 ">OmniStudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter OmniStudio Settings, and then select **OmniStudio Settings**.
2. Disable **Managed Package Runtime**.
3. Enable **OmniStudio MetaData**.