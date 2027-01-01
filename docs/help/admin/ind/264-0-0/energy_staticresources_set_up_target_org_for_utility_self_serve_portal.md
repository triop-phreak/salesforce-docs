---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bea8e30f53242829ce572c3535a90f965bf1d1528c3f50687f28a2534a883987
title: Configure Your Org for Utility Self Service Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/energy_staticresources_set_up_target_org_for_utility_self_serve_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.energy_staticresources_set_up_target_org_for_utility_self_serve_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e486c162216817f3fb88f12a1d802717aaaf58d9cced7e31c18bd50cac626f79
description: Configure your org for Utility Self Service Portal. After you complete this configuration, you can download and deploy the Utility Self Service Portal components.
products:
  - Energy and Utilities
release: "264"
---
# Configure Your Org for Utility Self Service Portal

Configure your org for Utility Self Service Portal. After you complete this configuration, you can download and deploy the Utility Self Service Portal components.

Before You Begin:

If you haven't already done so, install ​the Salesforce Industries Communications, Media, and Energy managed package on your target org and complete the [Post-Install steps for CME](https://help.salesforce.com/s/articleView?id=ind.comms_post_install_steps_for_cme__order_management__and_contract_lifecycle_management.htm&language=en_US&type=5).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-energy_utilities-264-0-0-production-enus/a7e3a745-4d2d-41c7-8855-23812b78bc90/images/icon_note.png)

Note Utility Self Service Portal is supported only for orgs that use Standard OmniStudio Content, and Standard OmniStudio Content and Runtime. To find out which OmniStudio version your org uses, see [Considerations for Using OmniStudio with Energy & Utilities Cloud](https://help.salesforce.com/s/articleView?id=ind.energy_considerations_for_using_omnistudio.htm&release=264.0.0&type=5 "Learn more about the versions of OmniStudio and how to tell which version you're using.").

To configure your org for Utility Self Service Portal, perform these steps in sequence:

## Create Customer Community User Profiles for Utility Self Service Portal

Create a customer community user profile that your customers use to access the features of Utility Self Service Portal.

Before You Begin

Follow the steps in [Create an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&type=5&language=en_US) to set up a sample digital experience site on your Target Org. In the site settings, set the **Name** to Self Service Portal, and **URL** to service.

1. To go to the Setup Home page, click the gear icon labeled **Setup** and then click **Setup**.
2. In **Quick Find**, enter Profiles and then under **Users** click **Profiles**.
3. On the Profiles page, click **New Profile**.
4. New profiles are created based on an existing user profile. In **Existing Profile**, select **Customer Community User**.
5. In Profile Name enter Energy Self Service Customer Community User. This is the profile that you assign to customers.
6. Click **Save**.
    
    The Profile details page displays all the permissions of the new profile. While you can edit the Customer Community User profile on this page, it is recommended that you retain all the default settings. Modifying the permissions of this profile could result in customers being unable to complete certain workflows.

## Enable Account Contact Relationship

A contact can be associated with multiple accounts. Enabling the Account Contact Relationship access mapping allows sales agents to track the relationships between the customers and businesses they work with.

1. Go to **Setup**.
2. In the Quick Find box, search Account and select **Account Settings**.
3. Click **Edit**.
4. Select **Allow users to relate a contact to multiple accounts**, and click **Save**.

## Enable Program Benefits

To access and use program management capabilities, turn on Program and Benefit Management Settings.

1. Go to Setup.
2. In the Quick Find box, search for and open **Program and Benefit Management Settings**.
3. Turn on **Create and manage your programs, benefits, and goals**.

## Review Organization Wide Default Sharing Settings

Review the Organization-Wide-Defaults (OWD) to ensure that guest users are able to access the Utility Self Service Portal.

Some organizations choose to control object access globally using org-wide default settings. Refer to this table for suggested access settings for Utility Self Service Portal objects.

These are suggestions only—your organization may have different security model requirements. Check with your system administrator or implementation partner for help and advice about sharing settings.

For more information about OWD settings, see [Organization Wide Sharing Defaults](https://help.salesforce.com/s/articleView?id=sf.security_sharing_owd_about.htm&language=en_US).

1. To go to the Setup Home page, click the gear icon labeled **Setup** and then click **Setup**.
2. In the **Quick Find** box, search for Sharing Settings. Set the sharing defaults:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col>
                  <col>
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22855e383">
                      <p style="margin-bottom:0;">Object</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22855e389">
                      <p style="margin-bottom:0;">Default External Access</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e383 ">
                      <p style="margin-bottom:0;">Account and Contract</p>
                    </td>

                    <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e389 ">
                      <p style="margin-bottom:0;">Public Read Only</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e383 ">
                      <p style="margin-bottom:0;">Premises</p>
                    </td>

                    <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e389 ">
                      <p style="margin-bottom:0;">Public Read Only</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e383 ">
                      <p style="margin-bottom:0;">Attribute Assignments</p>
                    </td>

                    <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e389 ">
                      <p style="margin-bottom:0;">Public Read/Write</p>
                    </td>

                  </tr>
                </tbody>
              </table>
3. Additionally, for orgs using Omnistudio for Vlocity, set these sharing defaults:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:50%">
                  <col style="width:50%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22855e468">
                      <p style="margin-bottom:0;">Object</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22855e474">
                      <p style="margin-bottom:0;">Default External Access</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e468 ">
                      <p style="margin-bottom:0;">Vlocity Action</p>
                    </td>

                    <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e474 ">
                      <p style="margin-bottom:0;">Public Read Only</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e468 ">
                      <p style="margin-bottom:0;">Vlocity Attribute Category</p>
                    </td>

                    <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e474 ">
                      <p style="margin-bottom:0;">Public Read/Write</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e468 ">
                      <p style="margin-bottom:0;">Vlocity Omniscript</p>
                    </td>

                    <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e474 ">
                      <p style="margin-bottom:0;">Public Read Only</p>
                    </td>

                  </tr>
                </tbody>
              </table>
4. Additionally, for orgs using Standard Omnistudio Content, set these sharing defaults:
    
    <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                  <col style="width:33.33333333333333%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22855e555">
                      <p style="margin-bottom:0;">Object</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22855e561">
                      <p style="margin-bottom:0;">Default Internal Access</p>
                    </th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d22855e567">
                      <p style="margin-bottom:0;">Default External Access</p>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e555 ">
                      <p style="margin-bottom:0;">Omni Process</p>
                    </td>

                    <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e561 ">
                      <p style="margin-bottom:0;">Public Read Only</p>
                    </td>

                    <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e567 ">
                      <p style="margin-bottom:0;">Public Read Only</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e555 ">
                      <p style="margin-bottom:0;">Contact</p>
                    </td>

                    <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e561 ">
                      <p style="margin-bottom:0;">Public Read/Write</p>
                    </td>

                    <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e567 ">
                      <p style="margin-bottom:0;">Private</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e555 ">
                      <p style="margin-bottom:0;">Vlocity Attribute Category</p>
                    </td>

                    <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e561 ">
                      <p style="margin-bottom:0;">Public Read/Write</p>
                    </td>

                    <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e567 ">
                      <p style="margin-bottom:0;">Public Read/Write</p>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Object" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e555 ">
                      <p style="margin-bottom:0;">Asset</p>
                    </td>

                    <td data-label="Default Internal Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e561 ">
                      <p style="margin-bottom:0;">Controlled by Parent</p>
                    </td>

                    <td data-label="Default External Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d22855e567 ">
                      <p style="margin-bottom:0;">Controlled by Parent</p>
                    </td>

                  </tr>
                </tbody>
              </table>

## Assign Admin Permissions

Assign the Program and Benefit Management Access to the system administrator user to use the application approval datapack.

1. From Setup, in the Quick Find Box, enter Users, and then select **Users**.
2. Click the user assigned to the System Administrator profile.
3. In Permission Set Assignments, click **Edit Assignments**.
4. From Available Permission Sets, move the **Program and Benefit Management Access** permission set to Enabled Permission Sets.
5. Save your changes.