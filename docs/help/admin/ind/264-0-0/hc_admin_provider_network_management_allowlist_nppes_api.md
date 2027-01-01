---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 420284bff96c4f69101bcbf77e296933ec785baada7c6460405777f8ae5c6287
title: Configure Remote Site Settings for the NPPES Registry Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_allowlist_nppes_api.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_allowlist_nppes_api.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2aefd2f06f116175a99662203116dd881f1c7bbf8b6a6a4ccd7e3ac2e64628e4
description: Before any apex callout, visualforce page, or javascript code using XmlHttpRequest can access the NPPES API, the API must be registered in the Remote Site Settings page, or the callout fails. Salesforce prevents calls to unauthorized network addresses.
products:
  - Health
release: "264"
---
# Configure Remote Site Settings for the NPPES Registry Site

Before any apex callout, visualforce page, or javascript code using XmlHttpRequest can access the NPPES API, the API must be registered in the Remote Site Settings page, or the callout fails. Salesforce prevents calls to unauthorized network addresses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d110494e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110494e66 ">Add a new remote site</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110494e66 ">Customize Application or Modify All Data</td>

          </tr>
        </tbody>
      </table>

To register the NPPES NPI registry:

1. From Setup, enter Remote Site Settings in the Quick Find box, then select **Remote Site Settings**.
2. Click **New Remote Site**.
3. For the Remote Site Name, enter a descriptive name such as NPPESRegistryIntegration.
4. Enter the URL for the NPPES registry site.
    
    URL: [https://npiregistry.cms.hhs.gov/](https://npiregistry.cms.hhs.gov/)
5. Optionally, enter a description of the site.
6. Ensure that the Active checkbox is selected (If not, select it).
7. Save your changes.