---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c933b117532128bb9c71152ccf3d691b8fb59afcc929576ae7d6c1e5a53dd29e
title: Add the Leads to Review Component to the Channel Management Console
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/salesforce_prm_setup_cmc_leads_to_review.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.salesforce_prm_setup_cmc_leads_to_review.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b26f49d4eb7a8b9e085cfaa4886ba32ce650e4b2a98c57e28d94976065083cd7
description: Add the Leads to Review component to the Channel Management Console so channel managers can review deals that partners register from their Experience Cloud sites.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Add the Leads to Review Component to the Channel Management Console

Add the Leads to Review component to the Channel Management Console so channel managers can review deals that partners register from their Experience Cloud sites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for channel managers in Lightning Experience in <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Sales Cloud or Service Cloud. You must have at least one <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;type=5&amp;language=en_US" target="_blank">PRM add-on license</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d3947e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d3947e68 ">To set up the console: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d3947e68 ">
              <p>Customize Application </p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

By default, Leads to Review displays leads from the list view, Leads Created by Partners This Month. That list view shows only leads that are related to partner accounts. Leads to Review performs best when you make sure that relating partner accounts to your leads is a required part of your indirect sales process. Likewise, verify from the Object Manager in Setup that the Partner Account field is visible from the Lead object. If your company prefers not to use partner accounts, consider changing which list view is used when you customize the default experience.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/images/icon_note.png)

Note Each time you open the channel management console home page from the Channel Management page in PRM Setup, a new version of the default home page is created. To edit an existing version of the home page that you created previously, go to the Lightning App Builder page in Setup and open the existing home page from that location.

1. From Setup, in the Quick Find box, enter PRM, and then select **Channel Management**.
2. Under the Manage Channels from a Console App section, from the Add the Leads to Review Component step, click **Go to App Builder**. The default Channel Management Console home page opens in Lightning App Builder.
3. Under Components, search for Leads to Review and drag it onto the console layout.
4. [Customize the Leads to Review Component](https://help.salesforce.com/s/articleView?id=slack.salesforce_prm_setup_cmc_leads_to_review_customize.htm&type=5&language=en_US).
5. Click **Save**.
6. From App Builder, set this page as the home page for the Channel Management App.
    1. Click Activation.
    2. Click the App Default tab.
    3. Click Assign to Apps.
    4. Select the Channel Management app and click Next.
    5. Click Save.
7. Verify that the Approved and Rejected picklist values are added to the Status field on the Lead object.
    1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
    2. Click **Lead** and then click **Fields & Relationships**.
    3. Click **Lead Status**.
    4. Check the Lead Status Picklist Values section for the Approved and Rejected values. If you see those values, skip this step. If you see those values in the Inactive Values section, activate them. If you don’t see those values, click **New** in the Lead Status Picklist Values section to add them.

Return to the Channel Management page in Setup to [finish setting up the Channel Management Console](https://help.salesforce.com/s/articleView?id=xcloud.salesforce_prm_setup_cmc.htm&release=264.0.0&type=5 "To give channel managers access to the Channel Management Console, Salesforce admins must enable the console, assign permissions, and share default components with channel managers, such as the Channel Management Overview Dashboard. Salesforce admins can customize the console some aspects of the console directly from PRM Setup, such as adding custom objects, adding the Leads to Review component, and setting Channel Management as the default app for channel managers. Salesforce admins can customize the console further from the App Builder by altering the Leads to Review component or creating other useful components and adding them to the console.").