---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 982e2c35fa9b49fd4d414a0df28fe49f02e656ed26809bbf22443df4b2e4b9a1
title: Create a Named Credential for Candid Charity Check
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/grmk_create_named_credential_candid_charity_check.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.grmk_create_named_credential_candid_charity_check.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5197fe9baca36d118e827fd227d2e6b3107cbf637ee94914f8564ee4c9eb4971
description: Create a named credential that specifies the Candid API base URL and links to the external credential that you created.
products:
  - Nonprofit
  - Public Sector
release: "264"
---
# Create a Named Credential for Candid Charity Check

Create a named credential that specifies the Candid API base URL and links to the external credential that you created.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Nonprofit Cloud for Grantmaking and Public Sector Solutions. <a href="https://help.salesforce.com/s/articleView?id=ind.grmk_grantmaking_permission_sets.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Grantmaking. Then learn about how your product handles permissions and how to assign them.">View edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d4091e67">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d4091e67 ">To create a named credential:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d4091e67 ">Grantmaking Manager permission set</td>

          </tr>
        </tbody>
      </table>

Before you begin, [configure an external credential for Candid APIs](https://help.salesforce.com/s/articleView?id=ind.grmk_configure_external_credential_candid.htm&release=264.0.0&type=5 "Create an external credential that tells Salesforce how to authenticate to Candid APIs. The external credential stores your subscription keys as principals and adds the required subscription key request header.").

1. From Setup, in the Quick Find box, find and select **Named Credentials**.
2. Click **Named Credentials**.
3. Click **New**.
4. Set these fields.
    1. Label: Candid: Charity Check
    2. Name: Candid\_CharityCheck
    3. URL: https://api.candid.org
        
        The external service’s action attaches the /charitycheck/v1/{!EIN} suﬃx to the endpoint.
    4. Turn on **Enabled for Callouts**.
    5. External Credential: **Candid Charity Check**
    6. Deselect **Generate Authentication Header**.
        
        Candid APIs use the Subscription-Key header for authentication rather than the standard authorization header.
    7. Select **Allow Formulas in HTTP Header**.
        
        Salesforce uses this setting to evaluate the formula expression in the Subscription-Key custom header at run time.
    8. Deselect **Allow Formulas in HTTP Body**.
    9. Outbound Network Connection: **None**
5. Save your changes.
6. In the Custom Headers section, click **New**.
7. Set these fields.
    1. Name: Accept
    2. Value: application/json
    3. Sequence Number: 1
8. Save your changes.