---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee1c335b9135ce0ce9fde7f4fe1696f948ab80aced92170512606b20ffe65675
title: Set Up Co-Branded Emails for Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pem_co_branded_emails_setup.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pem_co_branded_emails_setup.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 99f0ef1afa72383e239cddf2f9d30bb7ade83cdc9b1d28f0da3d93882c35fcb1
description: Before partners can browse campaigns and send co-branded emails, admins must complete the setup.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Set Up Co-Branded Emails for Partners

Before partners can browse campaigns and send co-branded emails, admins must complete the setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions in Agentforce for Sales with Partner Ecosystem Management - Members, Partner Ecosystem Management - Login.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d16166e69">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16166e69 ">To set up Co-Branded Emails for Partners</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16166e69 ">Customize Application</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d16166e69 ">To turn on Marketing Application </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d16166e69 ">Marketing Cloud Admin Permission Set</td>

          </tr>
        </tbody>
      </table>

1. From the gear icon, select **Salesforce Go**, and then search for Co-Branded Emails for Partners on the Salesforce Go Home page.
2. Turn on Co-Branded Emails for Partners.
3. Enable Marketing Cloud.
4. Assign **PartnerEmailAndFlowAccessPsg** permission set group to partner users.
5. Edit the List View Button Layout for Contact, Lead, and Campaign to add the **Send Distributed Message** custom button. See [Add, Remove, or Create Buttons For Salesforce List View](https://help.salesforce.com/s/articleView?id=000386168&type=1&language=en_US).
6. Follow the steps on the setup page to add the Distributed Messages component to the partner portal, add an organization-wide email address, and update sharing settings.
7. Add a channel to the marketing CMS workspace where your marketing content is stored.
    1. Open the workspace.
    2. Click the settings menu on the workspace and select **Channels**.
    3. Click **Manage Channels**.
    4. Click the plus symbol next to the users or public groups that you want to add, or create a channel.
    5. Save your changes.
        
        You receive an email when your workspace’s channels are updated.
8. Create a public group for partner users who need access to marketing content, then add the group to the CMS workspace.
    1. Open the workspace.
    2. Click the settings menu on the workspace and select **Contributors**.
    3. Click **Add Contributors**.
    4. Search for users or public groups.
    5. Click the plus symbol next to the users or public groups that you want to add.
    6. Click **Next**.
    7. For each user or public group, assign a contributor role.
    8. Click **Finish**.
9. Add partner users to the Marketing Landing Page site as members.
10. Add the CDN URLs to the list of trusted URLs.
    
    - The CDN URL for production environment is `https://*.cdn.salesforce-experience.com`.
    - The CDN URL for sandbox environment is `https://{site}.cdn.salesforce-experience-com.{org-hash}.{location}.crm.dev`.