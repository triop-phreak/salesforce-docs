---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fdd68bf9ef748b31df3c722f73544c2fe7d592d16355ae4b8a1f6e1e61eb6adc
title: Chatter User Licenses
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/users_license_types_chatter.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.users_license_types_chatter.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8ca0ba3a65068d4b2b6a54a4081e20248bcb27618765c6a65ace2355df238605
description: "All standard Salesforce licenses allow free Chatter access for everyone in your organization. Salesforce also offers Chatter-specific licenses: Chatter External, Chatter Free, and Chatter Only (also known as Chatter Plus). The Chatter Only license is available for purchase only by existing Chatter Plus customers. For new customers, the Lightning Platform Starter license is a step up from Chatter Only, giving your users access to a more robust set of features."
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Chatter User Licenses

All standard Salesforce licenses allow free Chatter access for everyone in your organization. Salesforce also offers Chatter-specific licenses: Chatter External, Chatter Free, and Chatter Only (also known as Chatter Plus). The Chatter Only license is available for purchase only by existing Chatter Plus customers. For new customers, the Lightning Platform Starter license is a step up from Chatter Only, giving your users access to a more robust set of features.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic
            and Lightning Experience</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Chatter External and Chatter Free licenses are available in: <strong>Group</strong>,
              <strong>Professional</strong>, <strong>Enterprise</strong>,
              <strong>Performance</strong>, <strong>Unlimited</strong>, <strong>Contact
                Manager</strong>, and <strong>Developer</strong>
              Editions
            </p>
            <p>Chatter Only (also known as Chatter
              Plus) licenses are available in:
              <strong>Professional</strong>, <strong>Enterprise</strong>
              <strong>Unlimited</strong>, and <strong>Performance</strong>
              Editions
            </p>
            <p style="margin-bottom:0;">Lightning Platform Starter licenses
              are available in: <strong>Enterprise</strong>,
              <strong>Performance</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> editions
            </p>
          </td>

        </tr>
      </tbody>
    </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note Beginning in Summer ’26, Chatter is turned off by default in all new orgs. For any features in these orgs that require access to Chatter functionality or the Chatter APIs, turn on Chatter by going to **Setup** | **Chatter Settings** and selecting **Enable**. For details, see [Chatter Is Turned Off by Default in New Orgs Beginning in Summer ’26](https://help.salesforce.com/s/articleView?id=experience.collab_chatter_default_off.htm&type=5&language=en_US).

## Chatter External

This license is for users who are outside of your company’s email domain. These external users, also called customers, can be invited to Chatter groups that allow customers. Customers can access information and interact with users only in the groups they’re invited to. They have no access to Chatter objects or data. Chatter External users can view user profiles, but they can’t edit them.

## Chatter Free

The Chatter Free license is for users who don’t have Salesforce licenses but must have access to Chatter. These users can access standard Chatter items such as people, profiles, groups, and files, but they can’t, for security reasons, access any Salesforce objects or data. For example, Chatter Free users can’t be attendees at events created in Salesforce. Chatter Free users can be Chatter moderators.

Chatter Free users don’t see tabs like other Salesforce users. Chatter Free users access feeds, people, groups, and files using the App Launcher in Lightning Experience. In Salesforce Classic, users access these features from links in the page sidebar.

Salesforce administrators can upgrade a Chatter Free license to a standard Salesforce or Lightning Platform Starter license at any time. You can’t convert a standard Salesforce, Lightning Platform Starter, or Chatter Only license to a Chatter Free license.

## Chatter Only (Chatter Plus)

The Chatter Only license is also known as the Chatter Plus license. It’s available only to existing Chatter Plus customers. The Chatter Plus license is for users who don’t have Salesforce licenses but must have access to Chatter and some additional Salesforce objects. Chatter Plus users can be Chatter moderators and have access to standard Chatter people, profiles, groups, and files pages. They can also

- View Salesforce accounts and contacts
- Use Salesforce CRM Content, Ideas, and Answers
- Access dashboards and reports
- Use and approve workflows
- Use the calendar to create and track activities
- View and modify up to 10 custom objects
- Add records to groups

If you’re an existing Chatter Plus customer, you can buy more Chatter Plus licenses, or you can upgrade to Lightning Platform Starter.

By default, the tabs for standard Salesforce objects are hidden from Chatter Plus users. Expose these tabs if you want to make them available to Chatter Plus users.

## Lightning Platform Starter (for Partner and Customer Sites)

The Lightning Platform Starter license is for users in Experience Cloud sites who must have access to Chatter and a wide variety of Salesforce objects. Lightning Platform Starter users can be Chatter moderators and have access to standard Chatter people, profiles, groups, and files pages. They can also interact with

- Accounts
- Assets
- Cases
- Contacts
- Dashboards (read only)
- Documents
- External Objects (Salesforce Connect)
- Events and Calendars
- Ideas
- List Views
- Notes and Attachments
- Reports
- Tasks
- Work Orders
- Work Order Line Items

Besides working with these objects, Lightning Platform Starter users have access to these Salesforce features, capabilities, and custom objects

- 20-MB data storage per user license, and 2-GB file storage per user license
- 200 API calls per day per member for Enterprise Edition or Unlimited Edition orgs
- Direct Messages
- 10 custom objects per license (custom objects in managed packages don’t count towards this limit)
- Knowledge (read only)
- Roles and Advanced Sharing
- Salesforce App
- Send Email
- Thanks Badges
- Tokens
- Workflow Approvals

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note For a detailed look at the benefits associated with a Lightning Platform Starter license, see [Experience Cloud User Licenses](https://help.salesforce.com/s/articleView?id=platform.users_license_types_communities.htm&release=264.0.0&type=5 "The following licenses are used for external users: Customer Community, Customer Community Plus, Partner Community, External Apps, External Identity, and Channel Account.").

## Chatter License Overview

This table shows the list of features that are available for Chatter External, Chatter Free, Chatter Only, and Lightning Platform Starter licenses.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57167e320">Feature</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57167e323">
              <p>Chatter External</p>
              <p style="margin-bottom:0;">(Access limited to items and people in the groups customers
                are invited to)</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57167e328">Chatter Free</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57167e331">
              <p>Chatter Only</p>
              <p style="margin-bottom:0;">(a.k.a. Chatter Plus)</p>
            </th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d57167e336">Lightning Platform Starter</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e320 ">Chatter Desktop client</td>

            <td data-label="Chatter External(Access limited to items and people in the groups customers are invited to)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e323 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Chatter Free" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e328 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Chatter Only(a.k.a. Chatter Plus)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e331 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Lightning Platform Starter" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e336 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e320 ">
              <p>Use the Salesforce mobile app</p>
              <p style="margin-bottom:0;">(Downloadable apps require the “API Enabled”
                profile permission)</p>
            </td>

            <td data-label="Chatter External(Access limited to items and people in the groups customers are invited to)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e323 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Downloadable app users can’t access Groups or People list views.</p>
            </td>

            <td data-label="Chatter Free" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e328 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Chatter Only(a.k.a. Chatter Plus)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e331 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Lightning Platform Starter" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e336 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e320 ">Feeds</td>

            <td data-label="Chatter External(Access limited to items and people in the groups customers are invited to)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e323 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Chatter Free" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e328 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Chatter Only(a.k.a. Chatter Plus)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e331 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Lightning Platform Starter" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e336 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e320 ">File sharing</td>

            <td data-label="Chatter External(Access limited to items and people in the groups customers are invited to)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e323 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Chatter Free" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e328 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Chatter Only(a.k.a. Chatter Plus)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e331 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Lightning Platform Starter" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e336 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e320 ">Files Connect</td>

            <td data-label="Chatter External(Access limited to items and people in the groups customers are invited to)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e323 ">&nbsp;</td>

            <td data-label="Chatter Free" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e328 ">&nbsp;</td>

            <td data-label="Chatter Only(a.k.a. Chatter Plus)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e331 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Lightning Platform Starter" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e336 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e320 ">Groups</td>

            <td data-label="Chatter External(Access limited to items and people in the groups customers are invited to)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e323 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Chatter Free" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e328 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Chatter Only(a.k.a. Chatter Plus)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e331 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Lightning Platform Starter" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e336 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e320 ">Invitations to join groups</td>

            <td data-label="Chatter External(Access limited to items and people in the groups customers are invited to)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e323 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Only customers who are also group managers can invite Chatter users from
                groups they have access to or people outside Chatter.</p>
            </td>

            <td data-label="Chatter Free" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e328 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Chatter Only(a.k.a. Chatter Plus)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e331 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Lightning Platform Starter" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e336 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e320 ">Profiles</td>

            <td data-label="Chatter External(Access limited to items and people in the groups customers are invited to)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e323 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Chatter External users can view profiles, but they can’t edit
                them.</p>
            </td>

            <td data-label="Chatter Free" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e328 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Chatter Only(a.k.a. Chatter Plus)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e331 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Lightning Platform Starter" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e336 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e320 ">Topics and hash tags</td>

            <td data-label="Chatter External(Access limited to items and people in the groups customers are invited to)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e323 ">&nbsp;</td>

            <td data-label="Chatter Free" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e328 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Chatter Only(a.k.a. Chatter Plus)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e331 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Lightning Platform Starter" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e336 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e320 ">Private messages</td>

            <td data-label="Chatter External(Access limited to items and people in the groups customers are invited to)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e323 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Chatter Free" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e328 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Chatter Only(a.k.a. Chatter Plus)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e331 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Lightning Platform Starter" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e336 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              (Direct Messages)</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e320 ">Global search</td>

            <td data-label="Chatter External(Access limited to items and people in the groups customers are invited to)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e323 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Search results include only those items that customers have access to via
                groups.</p>
            </td>

            <td data-label="Chatter Free" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e328 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Chatter Only(a.k.a. Chatter Plus)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e331 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Chatter only users have access to reports and dashboards but can’t use global
                search to find them.</p>
            </td>

            <td data-label="Lightning Platform Starter" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e336 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e320 ">Custom objects</td>

            <td data-label="Chatter External(Access limited to items and people in the groups customers are invited to)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e323 ">&nbsp;</td>

            <td data-label="Chatter Free" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e328 ">&nbsp;</td>

            <td data-label="Chatter Only(a.k.a. Chatter Plus)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e331 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Up
                to 10 custom objects</p>
            </td>

            <td data-label="Lightning Platform Starter" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e336 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e320 ">Accounts and contacts</td>

            <td data-label="Chatter External(Access limited to items and people in the groups customers are invited to)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e323 ">&nbsp;</td>

            <td data-label="Chatter Free" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e328 ">&nbsp;</td>

            <td data-label="Chatter Only(a.k.a. Chatter Plus)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e331 ">
              <p>
                <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              </p>
              <p style="margin-bottom:0;">Read only</p>
            </td>

            <td data-label="Lightning Platform Starter" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e336 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e320 ">Calendar and events</td>

            <td data-label="Chatter External(Access limited to items and people in the groups customers are invited to)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e323 ">&nbsp;</td>

            <td data-label="Chatter Free" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e328 ">&nbsp;</td>

            <td data-label="Chatter Only(a.k.a. Chatter Plus)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e331 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Lightning Platform Starter" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e336 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e320 ">Content library</td>

            <td data-label="Chatter External(Access limited to items and people in the groups customers are invited to)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e323 ">&nbsp;</td>

            <td data-label="Chatter Free" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e328 ">&nbsp;</td>

            <td data-label="Chatter Only(a.k.a. Chatter Plus)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e331 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Lightning Platform Starter" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e336 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e320 ">Ideas and answers</td>

            <td data-label="Chatter External(Access limited to items and people in the groups customers are invited to)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e323 ">&nbsp;</td>

            <td data-label="Chatter Free" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e328 ">&nbsp;</td>

            <td data-label="Chatter Only(a.k.a. Chatter Plus)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e331 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Lightning Platform Starter" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e336 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e320 ">Reports and dashboards</td>

            <td data-label="Chatter External(Access limited to items and people in the groups customers are invited to)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e323 ">&nbsp;</td>

            <td data-label="Chatter Free" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e328 ">&nbsp;</td>

            <td data-label="Chatter Only(a.k.a. Chatter Plus)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e331 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Lightning Platform Starter" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e336 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
              (access to dashboards is read-only)</td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e320 ">Tasks and activities</td>

            <td data-label="Chatter External(Access limited to items and people in the groups customers are invited to)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e323 ">&nbsp;</td>

            <td data-label="Chatter Free" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e328 ">&nbsp;</td>

            <td data-label="Chatter Only(a.k.a. Chatter Plus)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e331 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Lightning Platform Starter" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e336 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e320 ">Using and approving workflows</td>

            <td data-label="Chatter External(Access limited to items and people in the groups customers are invited to)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e323 ">&nbsp;</td>

            <td data-label="Chatter Free" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e328 ">&nbsp;</td>

            <td data-label="Chatter Only(a.k.a. Chatter Plus)" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e331 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

            <td data-label="Lightning Platform Starter" class="slds-cell-wrap" style="vertical-align:top;" headers="d57167e336 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/resources-global/_corporate/images/checkmark.png" alt="check icon indicating true"></span>
            </td>

          </tr>
        </tbody>
      </table>