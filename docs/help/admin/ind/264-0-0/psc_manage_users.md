---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: edb8efd4320615b63ca71a6e3ff37b4ab61d76eb9359cc1e2d82da4972b5e7ba
title: Manage Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_manage_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_manage_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 91978c9550eea96bbbb96338a51820be679f41f10b79dc6c5afa4b807489f60b
description: Update the existing profiles and user records for compliance officers and inspectors. Give users the permissions they need to complete their tasks.
products:
  - Public Sector
release: "264"
---
# Manage Users

Update the existing profiles and user records for compliance officers and inspectors. Give users the permissions they need to complete their tasks.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Set Up User Profiles

Update the profiles for compliance officers to let them run Salesforce flows.

### Required Editions

If a profile for compliance officers doesn’t exist, create one. See [Set Up User Profiles for Public Sector Solutions](https://help.salesforce.com/s/articleView?id=ind.psc_create_profiles.htm&type=5&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105623e91">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105623e91 ">To create and edit profiles:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105623e91 ">Manage Profiles and Permission Sets</td>

            </tr>
          </tbody>
        </table>

To update a profile:

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Next to the Compliance Officer profile, click **Edit**.
3. In the General User Permissions section, select **Run Flows**.
4. Save your changes.

## Set Up Sharing Settings

For users to be able to have the right level of access to each others’ data, make sure the sharing settings for the required objects are configured correctly.

Use this table and make sure the listed objects are configured with the minimum access requirements.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col> <col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Object</td><td class="slds-cell-wrap" style="vertical-align:top;">Internal Sharing</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Account and Contact</td><td class="slds-cell-wrap" style="vertical-align:top;">Public Read, Write</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Regulatory Authorities</td><td class="slds-cell-wrap" style="vertical-align:top;">Public Read Only</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Regulatory Code Violation</td><td class="slds-cell-wrap" style="vertical-align:top;">Public Read, Write</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Regulatory Transaction Fee</td><td class="slds-cell-wrap" style="vertical-align:top;">Public Read Only</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Violation Enforcement Action</td><td class="slds-cell-wrap" style="vertical-align:top;">Public Read, Write</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Visit</td><td class="slds-cell-wrap" style="vertical-align:top;">Public Read, Write</td></tr></tbody></table>

## Set Field-Level Security

Give compliance officers access to the Inspection Overview field on the Visit object to store the email draft.

The email draft overrides any existing data in the Inspection Overview field. To prevent data loss, create a custom field to store the email draft, and update the Email Visit Details flow to use it.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <colgroup>
            <col>
            <col>
          </colgroup>
          <tbody>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p><strong class="uicontrol">User Permissions</strong></p>
                <p style="margin-bottom:0;"><strong class="uicontrol">Needed</strong></p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">&nbsp;</td>

            </tr>
            <tr class="">
              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p style="margin-bottom:0;">To set field-level security:</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;">
                <p>Manage Profiles and Permission Sets</p>
                <p>AND</p>
                <p style="margin-bottom:0;">Customize Application</p>
              </td>

            </tr>
          </tbody>
        </table>

1. From Setup, in Object Manager, select Visit.
2. Click **Fields & Relationships**.
3. Click Inspection Overview and then click **Set Field-Level Security**.
4. For the Compliance Officer profile, select **Visible**, and then save your changes.

## Customize the Create Visit Summary Flow

Modify the out-of-the-box flow, Create Visit Summary, to include a link to your license and permit Experience Cloud site. The site link is used in the visit summary that is later emailed to the business owner.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d105623e394">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d105623e394 ">To customize a flow:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d105623e394 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

1. From Setup, in the Quick Find box, enter Flows, and then select **Flows**.
2. Click **Create Visit Summary**.
3. In the Flow Builder, under Toolbar, click **Manager**.
4. Under Variables, click **LpiCommunityLink**.
5. Replace the default value with the link to your license and permit site.
6. Click **Done**.
7. Save your changes and activate the flow.

#### See Also

- [Set Up User Profiles](https://help.salesforce.com/s/articleView?id=ind.psc_create_profiles.htm&language=en_US)
- [Modify Field Access Settings](https://help.salesforce.com/s/articleView?id=platform.modifying_field_access_settings.htm&type=5&language=en_US)
- [Set Field-Level Security for a Field on All Profiles](https://help.salesforce.com/s/articleView?id=platform.users_fields_fls.htm&type=5&language=en_US)