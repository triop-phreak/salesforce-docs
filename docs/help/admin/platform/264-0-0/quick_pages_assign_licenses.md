---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 817d6aac73cfb70930fd8bc9d6ca2c4cead1414df00bee5e9e093bf47335d3e9
title: Assign Licenses for Quick Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/quick_pages_assign_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.quick_pages_assign_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8d5c1524a3d72944488034143493b28f750f016704ce38ab603d56763664cce7
description: To grant access to paid plans to users who already have permission to create and edit Quick Pages, certain licenses, permission sets, and permissions are required.
products:
  - Salesforce Platform
release: "264"
---
# Assign Licenses for Quick Pages

To grant access to paid plans to users who already have permission to create and edit Quick Pages, certain licenses, permission sets, and permissions are required.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions with Foundations and Agentforce 1. Limited free access is available in <strong>Performance</strong> and <strong>Developer</strong> editions. Unavailable in Alibaba Cloud and Salesforce Government Cloud. Flex Credit and Unmetered plans require Data 360, Digital Wallet, and the Agentic Builder Tools add-on license. Unmetered plans also require the Unmetered Platform Developer and Admin AI User license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d996e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d996e70 ">To assign Quick Pages permissions to others</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d996e70 ">Assign permission sets or Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d996e70 ">To use Flex Credits</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d996e70 ">
              <p>Create and View Quick Pages</p>
              <p>AND</p>
              <p>Quick Pages Foundation User
                permission</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Agentforce Developer and Admin Tools permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d996e70 ">To use Unmetered</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d996e70 ">
              <p>Create and View Quick Pages</p>
              <p>AND</p>
              <p>Quick Pages Foundation User
                permission</p>
              <p>OR</p>
              <p>Agentforce Developer and Admin Tools permission
                set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">The unmetered Agentforce Vibes and AI-powered developer and admin tools
                permission</p>
            </td>

          </tr>
        </tbody>
      </table>

## Billing Models

Quick Pages offers two billing models for paid access plans: Flex Credits and Unmetered usage. To be on a paid plan, users require access to Flex Credits. To be on an Unmetered access plan, Users require Flex setup plus an additional license.

- Flex (Metered)—users pay per prompt via Flex Credits. Required for all paid Quick Pages users.
- Unmetered (Add-on)—users receive access to:
    - An unmetered model that doesn’t consume Flex Credits.
    - A premium model that includes a monthly allocation of tokens.

To switch a user from Unmetered to Flex Credits, unassign the Unmetered permission set. The user retains Flex Credit access.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-quick_pages-264-0-0-production-enus/a13fe3d8-09cc-41b6-ad29-c3e3215b588d/images/icon_note.png)

Note Unmetered access requires Flex Credits setup. However, when a user exhausts the included monthly token allocation, Quick Pages doesn’t automatically switch the user to Flex Credit billing. The admin still has to unassign the Unmetered permission set.

## Before You Start

You need:

- Salesforce admin access to the org that you’re configuring
- A qualifying SKU provisioned by your Salesforce account team (see the requirements for each setup)
- A list of users who need access
- The Salesforce Edge Network enabled
- Einstein Generative AI enabled
- Quick Pages enabled

## Set Up Flex Credit Access

To set up Flex Credit access, first make sure that your org has one of these Foundation Entitlement SKUs. These SKUs cost nothing extra and include Flex Credits. If you aren’t sure if you have the necessary SKU, ask your Salesforce account team or your Salesforce account executive.

- Salesforce Foundations—Entitlements—Flex Credits
- Salesforce Foundations—Entitlements—Flex Credits—OEM
- Salesforce Foundations—Entitlements—Flex Credits—VAR
- Flex—Entitlements—Agentforce 1 Edition
- Flex - Entitlements - Agentforce 1 Edition - LP
- Salesforce Foundations - Entitlements - Conversations
- Salesforce Foundations - Entitlements - Conversations - LP
- Salesforce Foundations - Entitlements - Flex Credits - LP
- Salesforce Foundations - Entitlements - Flex Credits - OEM - LP

Next, confirm that the permission set license is provisioned, and then assign the permission set.

1. From Setup, in the Quick Find box, search for and select **Company Information**.
2. Click **Permission Set Licenses** and confirm that **Agentforce Platform Developer and Admin** appears in the list.
3. In the Quick Find box, search for and select **Permission Sets**.
4. Select **Agentforce Developer and Admin Tools**.
    
    This permission set gives users permission for all agentic builders, such as Quick Pages, Builder Central, and Agentforce Vibes.
5. Click **Manage Assignments** | **Add Assignments**.
6. Select the users who need Flex Credit access for Quick Pages and confirm the assignment.

Flex Credits setup is complete: You assigned the permission set license and permission set to your users, and these users now have access to the Flex Credits plan. Stop here if Flex Credits access is all you need.

## Add Unmetered Access

The most efficient way to set up unmetered access for users is to create a new custom Unmetered permission set, create a permission set group that includes all the necessary permissions, and assign the permission set group to your users.

To set up unmetered access, your org must have the Agentforce 360 Platform—Developer and Admin Tools SKU. If you aren’t sure whether your org has this SKU, ask your Salesforce account team or your Salesforce account executive.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-quick_pages-264-0-0-production-enus/a13fe3d8-09cc-41b6-ad29-c3e3215b588d/images/icon_important.png)

Important Flex Credit setup is a prerequisite for unmetered usage, but it’s not an automatic billing fallback. When a user exhausts the monthly token allocation for unmetered access, Quick Pages doesn’t automatically switch the user to Flex Credit billing. The admin must unassign the Unmetered permission set from the user.

1. Confirm the Flex Credit permissions are set up. See [Set Up Flex Credits Access](https://help.salesforce.com/s/articleView?id=platform.quick_pages_assign_licenses.htm&release=264.0.0&type=5 "To set up Flex Credit access, first make sure that your org has one of these Foundation Entitlement SKUs. These SKUs cost nothing extra and include Flex Credits. If you aren’t sure if you have the necessary SKU, ask your Salesforce account team or your Salesforce account executive.").
2. Confirm that your Unmetered permission set license is provisioned.
    1. In Setup, in the Quick Find box, search for and select **Company Information**.
    2. Select **Permission Set Licenses** and verify that **Unmetered Platform Developer and Admin AI User** appears in the list.
3. Create a custom permission set and add the Unmetered system permission.
    1. In the Quick Find box, search for and select **Permission Sets**.
    2. Click **New**.
    3. Enter a descriptive label for the permission set, such as Unmetered Access.
    4. For License, select **Unmetered Platform Developer and Admin AI User**, and save your changes.
    5. On the custom permission set that you created, in the System section, click **System Permissions**, then click **Edit**.
    6. Select the **Provides access to unmetered Agentforce Vibes and AI-powered developer and admin tools** permission and save the change.
4. Create a permission set group that includes all the required permissions for unmetered access.
    1. In the Quick Find box, search for and select **Permission Set Groups**.
    2. Click **New Permission Set Group**.
    3. Give your permission set group a descriptive label, such as Unmetered Quick Pages Access, and save your change.
5. Add the necessary permission sets to your permission set group.
    1. On your permission set group overview page, in the Permission Sets section, click **Permission Sets in Group**.
    2. Click **Add Permission Set**.
    3. Select **Create and View Quick Pages**, click **Add**, and click **Done**.
    4. Follow the same steps to add the remaining permission sets.
        
        - Either **Quick Pages Foundation** or **Agentforce Developer and Admin Tools**
        - The custom permission set that you created in step 3
6. Assign the permission set group to users.
    1. On your permission set group overview page, click **Manage Assignments** | **Add Assignments**.
    2. Assign the permission set group the users who need unmetered access.

Unmetered setup is complete. Users can create Quick Pages on the Unmetered access plan using the monthly token allocation.

#### See Also

- [Set Up Quick Pages](https://help.salesforce.com/s/articleView?id=platform.quick_pages_setup.htm&type=5&language=en_US)
- [Manage Permission Set Groups](https://help.salesforce.com/s/articleView?id=platform.perm_uapa_manage_permset_groups.htm&type=5&language=en_US)
- [Unmetered Platform Developer and Admin AI User Permission Set License](https://help.salesforce.com/s/articleView?id=platform.users_license_types_psl_unmetered.htm&type=5&language=en_US)