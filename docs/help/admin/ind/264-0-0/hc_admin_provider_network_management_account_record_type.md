---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 346080445ba2eef5a9f929df587f909c6af63b4400b6a58b669e66ec1524df4b
title: Create the Carrier Record Type for Account
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_account_record_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_account_record_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 533281382aefaa6931e8a6c9c67345109915290d784b46585616f9d204aff072
description: Help your credentialing specialists handle the provider credentialing and verification processes by setting up the Carrier record type for the Account object and assigning it to the relevant user profiles. Then create the required account records. Providers select these carrier (insurance company) records when they fill in their Professional Liability Coverage information during the credentialing process.
products:
  - Health
release: "264"
---
# Create the Carrier Record Type for Account

Help your credentialing specialists handle the provider credentialing and verification processes by setting up the Carrier record type for the Account object and assigning it to the relevant user profiles. Then create the required account records. Providers select these carrier (insurance company) records when they fill in their Professional Liability Coverage information during the credentialing process.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d143581e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d143581e66 ">To create a record type for Accounts:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d143581e66 ">
              <p style="margin-bottom:0;">Update on accounts</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, open the Object Manager, and go to the Account object.
2. Under Record Types, click **New**.
3. Select **Master** from Existing Record Type.
4. Enter the label and name as **Carrier**.
5. Provide a description for the record type.
6. Select **Active** to activate the record type.
7. Select **Make Available** next to a profile to make the record type available to users with that profile.
8. For selected profiles, select **Make Default** next to a profile to make it the default record type for users of that profile.
9. Click **Next**.
10. Select **Account Layout** as the page layout for records with the Carrier record type.
    - To apply a single page layout for all profiles, select **Apply one layout to all profiles** and choose the page layout from the dropdown list.
    - To apply different page layouts based on user profiles, select **Apply a different layout for each profile** and choose a page layout for each profile.
11. Save your changes.
12. From the App Launcher, go to Accounts.
13. Create account records of Carrier record type, as required.
14. Save your changes.
    
    Your users will need these account records of Carrier record type during the credentialing process.