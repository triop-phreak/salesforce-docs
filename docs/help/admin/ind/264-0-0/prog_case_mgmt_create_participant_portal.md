---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 92be3ce0903110a175acf8266c4415eeede85f8c93e68f6524d698a382f8b38b
title: Create a Program Participant Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/prog_case_mgmt_create_participant_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_create_participant_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 04de09112e575334633661007c57b4b146e2f2d221def62ef2d70cd8144a80ab
description: Create an Experience Cloud site from the Participant Portal template, customize it for your organization, and publish it.
products:
  - Industry Solutions
  - Education
  - Nonprofit
  - Public Sector
release: "264"
---
# Create a Program Participant Portal

Create an Experience Cloud site from the Participant Portal template, customize it for your organization, and publish it.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Nonprofit Cloud, Track Applications, and Program Management enabled.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d1917e73">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1917e73 ">To create a program participant portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1917e73 ">
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p>View Setup and
                Configuration</p>
              <p>AND</p>
              <p>Advanced Program Management permission
                set</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Education Cloud Full Access permission set</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d1917e73 ">To grant participants access to the portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d1917e73 ">Program and Case Management for Experience Cloud permission set</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Digital Experiences, and select **Settings**.
2. Select **Enable Digital Experiences**.
3. In the Quick Find box, enter All Sites, and select it.
    
    The All Sites option isn't available until you enable Digital Experiences.
4. Click **New**.
5. Select the **Program Participant Portal** template, and then click **Get Started**.
6. Enter a name and URL for your site.
7. Click **Create**.
8. After your site is created, click **Builder** to open Experience Builder.
9. To customize branding, click **Settings**, click **Theme**, and then update the colors, fonts, and logo.
10. To customize navigation, click **Pages**, click **Navigation Menu**, and then add or remove menu items.
11. To customize a page, select the page from the Pages menu, and then add or rearrange components.
12. Save your changes.
13. Click **Publish**.
14. Review the changes, and then confirm that the site is published.
15. Notify participants that the site is available, and provide them with the site URL.

Assign the Program and Case Management for Experience Cloud permission set to participants who need access to the site. See [Assign a Permission Set to Users](https://help.salesforce.com/s/articleView?id=xcloud.assign_permission_set_to_user.htm&type=5&language=en_US).

Then configure whether participants register themselves or your staff creates their credentials. You can use either method, or both.

- **Self-registration:** See [Create a Self-Registration Page](https://help.salesforce.com/s/articleView?id=experience.external_identity_create_registration_page.htm&language=en_US).
- **Manual registration:** See [Manually Register a User for the Participant Portal](https://help.salesforce.com/s/articleView?id=ind.prog_case_mgmt_register_user_participant_portal.htm&release=264.0.0&type=5 "Set up the Participant Portal site for manual registration by configuring the contact page layout and creating logins for participants.").

Consider what access program participants have on the site. Review field-level security and page layouts so that participants see only the information that is relevant to them.