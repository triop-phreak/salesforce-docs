---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1b6ab449ce62a85f6251cc536fd55fec945021b84636cca7507ad485fd457e4
title: Configure Omnistudio Settings for Provider Network Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_omnistudio_runtime.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_omnistudio_runtime.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a44ee104460063353292e0b56168182b8fe61a2bc8f98c760f391ee7d8802f42
description: To seamlessly run Provider Network Management Omniscripts in Health Cloud, verify the Managed Package Runtime setting is disabled.
products:
  - Health
release: "264"
---
# Configure Omnistudio Settings for Provider Network Management

To seamlessly run Provider Network Management Omniscripts in Health Cloud, verify the Managed Package Runtime setting is disabled.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d120789e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d120789e66 ">To enable Omnistudio Runtime Settings and Omnistudio Metadata:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d120789e66 ">Omnistudio Admin permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Omnistudio Settings, and then select **OmniStudio Settings**.
2. Verify **Managed Package Runtime** is disabled. If it isn't, disable it.
3. Verify **OmniStudio MetaData** is enabled.