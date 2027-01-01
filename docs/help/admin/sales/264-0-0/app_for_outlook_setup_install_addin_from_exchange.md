---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e1753efc713d315a145260d8efd5ee5a3f3feb3f2939ebf706f054e48bfe4901
title: Deploy the Outlook Integration to Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/app_for_outlook_setup_install_addin_from_exchange.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.app_for_outlook_setup_install_addin_from_exchange.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e4781c88cd25f1f45fad44b66d6a9b10b849c44648db706a6fc111b214ba20c5
description: To use the Outlook integration, each sales rep needs the Salesforce add-in, which provides the integration features. The add-in includes the base integration experience, and Inbox features are unlocked when a user is set up to use Inbox.
products:
  - Sales Cloud
  - Cross Cloud
  - Service Cloud Voice
release: "264"
---
# Deploy the Outlook Integration to Users

To use the Outlook integration, each sales rep needs the Salesforce add-in, which provides the integration features. The add-in includes the base integration experience, and Inbox features are unlocked when a user is set up to use Inbox.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available with Sales Cloud, Service Cloud, and Lightning Platform in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:20%">
        <col style="width:80%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26948e80">Method</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26948e83">Notes</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d26948e80 ">Microsoft AppSource (Recommended)</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d26948e83 ">
            <p>We recommend that you or your users get the <a href="https://appsource.microsoft.com/en-us/product/office/WA104379334?tab=Overview" target="_blank">Salesforce add-in from Microsoft AppSource</a>.
              Installing the add-in from Microsoft AppSource ensures that your Outlook integration
              updates with new features after each Salesforce release. </p>
            <p>It’s best to work with
              your Exchange admin or IT department to deploy the add-in using Microsoft
              Centralized Deployment from the Exchange server. Distributing the add-in is helpful
              when users don’t have the permissions required to install add-ins themselves or when
              they can’t reach Microsoft AppSource.</p>
            <p>To determine whether Centralized
              Deployment is the right solution for you, see <a href="https://docs.microsoft.com/en-us/microsoft-365/admin/manage/centralized-deployment-of-add-ins?view=o365-worldwide" target="_blank">Determine if Centralized Deployment of add-ins
                works for your organization</a> in the Microsoft documentation. See the
              following Microsoft documents based on your server.</p>
            <ul>
              <li>Centralized Deployment for <a href="https://docs.microsoft.com/en-us/office/dev/add-ins/publish/centralized-deployment" target="_blank">Office add-ins with Office 365</a></li>
              <li>Centralized Deployment for <a href="https://docs.microsoft.com/en-us/exchange/add-ins-for-outlook-2013-help#add-in-access-and-installation" target="_blank">Office add-ins with Exchange</a></li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Method" class="slds-cell-wrap" style="vertical-align:top;" headers="d26948e80 ">Manifest File</td>

          <td data-label="Notes" class="slds-cell-wrap" style="vertical-align:top;" headers="d26948e83 ">
            <p>If your company security policies don’t allow access to Microsoft AppSource, you
              can download an XML manifest file to get the add-in. </p>
            <p>Infrequently, some features
              can require a change to the manifest file. If you use the manifest file to install
              the add-in, you must reinstall it to access features that require an update to the
              file. Check the release notes for each release for alerts about features that
              require a file update.</p>
            <p style="margin-bottom:0;">Get the file from the Outlook Integration and Sync page
              in Salesforce setup. The file opens as an XML file in your web browser. Use the
              browser’s Save As feature to save the page as a file. Then, either give the file to
              users so they can add it to their Outlook client, or deploy the add-in using
              Microsoft Centralized Deployment (MCD). If you give the file to users, they can
              install the file using the Add from File option in Outlook. According to Microsoft,
              Centralized Deployment can take 24–72 hours. </p>
          </td>

        </tr>
      </tbody>
    </table>

To learn more about installing, launching, and managing the Salesforce add-in from Outlook, see the following Microsoft documentation.

- [Desktop versions of Outlook](https://support.microsoft.com/en-us/office/get-an-office-add-in-for-outlook-1ee261f9-49bf-4ba6-b3e2-2ba7bcab64c8?ui=en-us&rs=en-us&ad=us)
- [Outlook on the web](https://support.microsoft.com/en-us/office/installed-add-ins-a61762b7-7a82-47bd-b14e-bbc15eaeb70f)

#### See Also

- [_External link:_ Salesforce add-in available in Microsoft AppSource](https://appsource.microsoft.com/en-us/product/office/WA104379334?tab=Overview)
- [_External link:_ Manage deployment of Office 365 add-ins in the Microsoft 365 admin center](https://docs.microsoft.com/en-us/office365/admin/manage/manage-deployment-of-add-ins?view=o365-worldwide)
- [_External link:_ Get an Office add-in for Outlook](https://support.microsoft.com/en-us/office/get-an-office-add-in-for-outlook-1ee261f9-49bf-4ba6-b3e2-2ba7bcab64c8?ui=en-us&rs=en-us&ad=us)