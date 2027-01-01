---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7536b4b6fadfc5dfbdfde05254b28aa69c08a28628698eed83b7158ae2755c4c
title: Create the Provider Record Type for Lead
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_provider_network_management_lead_record_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_provider_network_management_lead_record_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb7219d70a20ff0226c72437eb384610681da3c352e9caf6db9d53b495ea4150
description: Help your credentialing specialists handle the provider credentialing and verification processes by setting up the Provider record type for the Lead object and creating the required lead records. A leads record type must be associated with a leads process. If you don't have any active lead processes, you need to create one before you create the Provider record type.
products:
  - Health
release: "264"
---
# Create the Provider Record Type for Lead

Help your credentialing specialists handle the provider credentialing and verification processes by setting up the Provider record type for the Lead object and creating the required lead records. A leads record type must be associated with a leads process. If you don't have any active lead processes, you need to create one before you create the Provider record type.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87896e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87896e66 ">To create a record type for Leads:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87896e66 ">
              <p style="margin-bottom:0;">Update on leads</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, search for and then select **Lead Processes**.
2. If you don't have a lead process record, click **New** to create one.
3. Select **Master** as the existing lead process, enter a name and description for the new leads process, and save your changes.
4. From Setup, open the Object Manager, and go to the Lead object.
5. Under Record Types, click **New**.
6. Select **Master** as the existing record type.
7. Enter Provider as the label and name for the record type.
8. Select a lead process.
9. Optionally, provide a description for the record type.
10. To activate the record type, select **Active**.
11. To make the record type available to users with a profile, select **Make Available** next to that profile.
12. To make the record type the default record type for users of a profile, select **Make Default** next to that profile.
13. Click **Next**.
14. Select **Lead Layout** as the page layout for records with the Provider record type.
    - To apply a single page layout for all profiles, select **Apply one layout to all profiles**, and choose the page layout from the dropdown.
    - To apply different page layouts based on user profiles, select **Apply a different layout for each profile**, and choose a page layout for each profile.
15. Save your changes.
16. From the App Launcher, go to Leads.
17. Create lead records of the Provider record type, as required.
18. Save your changes.
    
    Your users need these lead records of the Provider record type during the credentialing process.