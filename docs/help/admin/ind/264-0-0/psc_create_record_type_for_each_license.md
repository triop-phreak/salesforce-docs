---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0c240bcd270e73b99c709749ef5ebf91d1ab2a58ad6bea987a5a038f5bad0bf
title: Create Record Types for License and Permit Applications
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_record_type_for_each_license.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_record_type_for_each_license.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 9afb09d0b9a4f95c9eed907df5924fb2a1b0d9d9a261a39ce823e94e07deab8a
description: Create record types so that you can then give business license and individual applications distinct application statuses, categories, and approval processes in Public Sector.
products:
  - Public Sector
release: "264"
---
# Create Record Types for License and Permit Applications

Create record types so that you can then give business license and individual applications distinct application statuses, categories, and approval processes in Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d28614e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28614e60 ">To create or change record types:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28614e60 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28614e60 ">To access the business license application and individual application objects:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d28614e60 ">Public Sector Access</td>

          </tr>
        </tbody>
      </table>

As a best practice, create record types whose names correspond to your license and permit types.

1. From the object management settings for business license application or individual application, go to **Record Types**.
2. Click **New**.
3. For Existing Record Type, select **Master**.
4. Enter a record type label, and then press Tab to automatically populate the record type name.
5. Enter a description.
6. Select **Active**.
7. Select the profiles that have access to the record type. To enable the record type for all profiles, select **Make Available** in the profile table header.
8. Select the profiles for which the record type is the default. To make it the default record type for all profiles, select **Make Default** in the profile table header.
9. Click **Next**.
10. Specify the page layout that shows for records of this type.
    - To apply one page layout for all profiles, select **Apply one layout to all profiles**, and then select the layout.
    - To apply different page layouts based on profiles, select **Apply a different layout for each profile**, and then select the layout for each profile.
11. Save your changes, or save them and create another record type.

To edit the picklist values for the record type, click the record type label, and then click **Edit** for the Application Status, Application Tier, Application Type, or Category picklist.