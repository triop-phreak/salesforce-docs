---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5947cafae5b18f6bd9368a2b542e714912a623dc8d4a0fb1df631777d5d95266
title: Set Up Quick Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/quick_pages_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.quick_pages_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a38fff691507b21db245e5492a2ed8de97a5a9ab7518e767e05c83f6092159b2
description: Configure your org to enable Quick Pages, and assign permissions to grant access to standard users to create, edit, and share pages, or only to view pages.
products:
  - Salesforce Platform
release: "264"
---
# Set Up Quick Pages

Configure your org to enable Quick Pages, and assign permissions to grant access to standard users to create, edit, and share pages, or only to view pages.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> editions with Foundations and Agentforce 1. Limited free access is available in <strong>Performance</strong> and <strong>Developer</strong> editions. Unavailable in Alibaba Cloud and Salesforce Government Cloud. Flex Credit and Unmetered plans require Data 360, Digital Wallet, and the Agentic Builder Tools add-on license. Unmetered plans also require the Unmetered Platform Developer and Admin AI User license.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d254e70">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254e70 ">To turn on Quick Pages</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254e70 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254e70 ">To assign Quick Pages permissions to others</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254e70 ">Assign permission sets or Manage Users</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254e70 ">To create, edit, view, and share Quick Pages</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254e70 ">Create and View Quick Pages</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254e70 ">To view Quick Pages</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254e70 ">View Quick Pages</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254e70 ">To use Flex Credits</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254e70 ">
              <p>Create and View Quick Pages </p>
              <p>AND</p>
              <p>Quick Pages Foundation User
                permission</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Agentforce Developer and Admin Tools permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d254e70 ">To use Unmetered</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d254e70 ">
              <p>Create and View Quick Pages</p>
              <p>AND</p>
              <p>Quick Pages Foundation User
                permission</p>
              <p>OR</p>
              <p>Agentforce Developer and Admin Tools permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">The
                unmetered Agentforce Vibes and AI-powered developer and admin tools permission</p>
            </td>

          </tr>
        </tbody>
      </table>

## Confirm that the Salesforce Edge Network and Einstein Are Turned On

Quick Pages uses Salesforce Multi-Framework to render a page. In most orgs, that means that the Salesforce App Domain is automatically enabled. Check to confirm that the domain and Salesforce Edge Network are both enabled. To use the paid plans with Quick Pages, confirm that Einstein Generative AI is turned on.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-quick_pages-264-0-0-production-enus/a13fe3d8-09cc-41b6-ad29-c3e3215b588d/images/icon_note.png)

Note Einstein Generative AI isn’t required to use Quick Pages via the free plan. In Performance and Developer Editions, Quick Pages is available only via the free plan.

1. From Setup, in the Quick Find box, search for and select **Salesforce Multi-Framework Apps**.
2. If you see the **Enable Domain** button, click it and confirm your change. If you don’t see this button, the domain is already enabled, and you can move to the next step.
3. In the Quick Find box, search for and select **My Domain**.
4. In the Routing and Policies section, if Salesforce Edge Network isn’t enabled, click **Edit**, select **Use Salesforce Edge Network**, and save your change. The setup usually takes several minutes.
5. If you’re using a paid plan: Make sure that Einstein Generative AI is turned on. From Setup, in the Quick Find box, search for and select **Einstein Setup** and then turn on Einstein. For more information, see [Set Up Einstein Generative AI](https://help.salesforce.com/s/articleView?id=ai.generative_ai_enable.htm&type=5&language=en_US).

## Turn On Quick Pages

Turn on the feature and assign permissions to users who need only to view pages, or who have create and edit permission but don’t need access to a paid plan. For users who need access to a paid plan, see Assign Licenses for Quick Pages.

1. From Setup, in the Quick Find box, search for and select **Quick Pages** and then turn on this feature.
2. Assign the Quick Pages permissions to your users. From Setup, search for and select **Permission Sets**.
    - Assign the **Create and View Quick Pages** permission set to the users who need to create, edit, share, clone, and delete pages.
    - Assign the **View Quick Pages** permission set to the users who need only to view pages.
3. The Quick Pages tab is visible by default for all profiles that come standard with Salesforce. To make the tab visible for custom profiles:
    1. In the Quick Find box, search for and select **Profiles**.
    2. Click **Edit** for the custom profile.
    3. In the Tab Settings section, for Quick Pages, select **Default On**.

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)
- [Salesforce Edge Network](https://help.salesforce.com/s/articleView?id=xcloud.domain_name_edge_network.htm&type=5&language=en_US)
- [_Salesforce Multi-Framework Developer Guide_: Set Up Your Org for Multi-Framework App Development](https://developer.salesforce.com/docs/platform/multiframework/guide/mfw-setup.html#review-prerequisites-and-considerations)