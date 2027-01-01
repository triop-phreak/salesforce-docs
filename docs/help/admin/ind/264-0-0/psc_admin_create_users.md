---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 146f0a626449a5d75cd1d0cb3c5a92f7a9dead27dd695c32fe1f918fa722d62d
title: Create Users for Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_create_users.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_create_users.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dd4ee0ae6c2077473be8951bce8bd352ba866ccbbe148454ebfedf6976bce3ee
description: Create user records for the intake officers, inspectors, reviewers, and other department and agency employees who use Public Sector.
products:
  - Public Sector
release: "264"
---
# Create Users for Public Sector

Create user records for the intake officers, inspectors, reviewers, and other department and agency employees who use Public Sector.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d10627e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d10627e63 ">To add users:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d10627e63 ">Manage Internal Users</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Users and then select **Users**.
2. Click **New User**.
3. Specify details for the user, paying close attention to these fields.
    - Enter the user’s name and email address, and a unique username in the form of a email address. By default, the username is the same as the email address. The username must be unique across all Salesforce orgs, including trial and Sandbox orgs.
    - For User License, select **Salesforce**.
    - Select a Role. If you’re not using roles in your org, select **None Specified**.
    - For Profile, select an appropriate value, such as **Reviewer** or **Compliance Manager**.
    - Under Locale Settings, specify the correct Time Zone for the user.
4. If you’re ready for the person to start using Public Sector, select **Generate new password and notify user immediately**. Salesforce emails the user’s login name and a temporary password to the user.
5. Save your changes.