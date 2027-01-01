---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4ac9c661b0eb56bd1cea6eb281c92eef15a400a5946294b930c154bbb025d198
title: Send Visitor Information to the Salesforce Lead Object
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_microsites_lead_form.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_microsites_lead_form.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: f711bfa63008a15523a2ac85c9832087a0bafd1d4e6ed71dcc5af08ae7ee22a6
description: Use the Lead Form component in the Microsite template to capture visitor information in your site and create a new Lead record in Salesforce.
products:
  - Experiences
release: "264"
---
# Send Visitor Information to the Salesforce Lead Object

Use the Lead Form component in the Microsite template to capture visitor information in your site and create a new Lead record in Salesforce.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d126581e64">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d126581e64 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d126581e64 ">
              <ul>
                <li>Create and Set Up Experiences AND View Setup and Configuration AND be a member
                  of the site<p>OR</p>
                </li>

                <li>View Setup and Configuration AND be a member of the site AND have appropriate
                  <a href="https://help.salesforce.com/s/articleView?id=experience.networks_access_control_overview.htm&amp;language=en_US" target="_blank">role-based site access</a>
                </li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note The Lead Form component is designed to collect information from guest users. It can't be used for authenticated users.

1. To allow your site to access the proper access to the Leads object, navigate to Workspaces and select the Administration tile.
2. Select **Preferences**.
3. Under **General**, select ​**​Allow guest users to access public APIs** and click **Save**.
4. Navigate back to Experience Builder and select **Settings**.
5. Under **Guest User Profile**, select the link with your site name.
6. From the example profile, select **Edit**.
7. Under **Standard Object Permissions**, select **Read** and **Create** next to the Leads object.
8. Click **Save**.
9. Under **Field Level Security**, select a field and allow access to the fields you intend to capture.
10. Save your work.