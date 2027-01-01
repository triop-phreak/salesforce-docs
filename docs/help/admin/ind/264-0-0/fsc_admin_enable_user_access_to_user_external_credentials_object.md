---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8a0e46dfecceba7142c61082f0f743c6a7c9d89de56464cbb1474c4be3a32247
title: Enable User Access to User External Credentials Object for Transaction Dispute Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_enable_user_access_to_user_external_credentials_object.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_enable_user_access_to_user_external_credentials_object.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 64e2e424145f7d0d5b0b9777de0c63ba4966fa513791ef92ce243f555a3cd755
description: To authenticate users with external systems, such as Mastercom®, enable access to the User External Credentials object. Users need this access to store the encrypted tokens required to perform callouts, such as retrieving transaction data or submitting chargebacks.
products:
  - Financial Services
release: "264"
---
# Enable User Access to User External Credentials Object for Transaction Dispute Management

To authenticate users with external systems, such as Mastercom®, enable access to the User External Credentials object. Users need this access to store the encrypted tokens required to perform callouts, such as retrieving transaction data or submitting chargebacks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d348905e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d348905e69 ">To view external credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d348905e69 ">View Setup and Configuration</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d348905e69 ">To create, edit, or delete external credentials:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d348905e69 ">Manage Named Credentials or Customize Applications</td>

          </tr>
        </tbody>
      </table>

Named credentials reference external credentials, which specify authentication protocols and authorization information. In turn, external credentials use user external credentials to store encrypted authentication tokens. Any user performing an authenticated callout needs profile- or permission set-based access to user external credentials.

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Click the profile for whom you want to enable user external credentials.
3. Scroll to Standard Object Permissions and find **User External Credentials**.
4. Select the box for **Read** permission.
5. Save your changes.

#### See Also

- [Enable User External Credentials](https://help.salesforce.com/s/articleView?id=xcloud.nc_user_external_credentials.htm&type=5&language=en_US)