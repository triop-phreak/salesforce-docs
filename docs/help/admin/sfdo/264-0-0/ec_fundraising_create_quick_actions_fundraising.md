---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4b4ab8dc113fd5eeb413c4e2f1219ea89d993cff3a6c7283268edd8bdab4a5d4
title: Create Quick Actions for Fundraising in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_create_quick_actions_fundraising.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_create_quick_actions_fundraising.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c294567b9a23ad6f76ab6290c78f48d50a581ae5d9c728b597ecf809781f3350
description: To create quick actions in your Fundraising apps, create Action Launcher deployments.
products:
  - Education Cloud
release: "264"
---
# Create Quick Actions for Fundraising in Education

To create quick actions in your Fundraising apps, create Action Launcher deployments.

### Required Editions

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Education Cloud: **Enterprise**, **Performance**, **Unlimited**, and **Developer** Editions |
| Nonprofit Cloud: **Enterprise**, **Unlimited**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col style="width:100%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13992e95">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d13992e95 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d13992e95 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
              and <strong>Developer</strong> Editions with Education Cloud</p>
          </td>

        </tr>
      </tbody>
    </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13992e144">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d13992e147">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d13992e144 ">To create quick actions:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d13992e147 ">
            <p>Customize Application</p>
            <p>AND</p>
            <p>Modify All Data</p>
            <p>AND</p>
            <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education Cloud Full Access permission set</a></p>
          </td>

        </tr>
      </tbody>
    </table>

For example, create a deployment on the Account object in the Fundraising Operations app that includes these flows.

- Close Gift Commitment
- Manage Gift Commitment Schedules
- Pause | Resume
- Update Recurring Gift Commitment Schedule
- Upgrade | Downgrade Commitment

1. To show the Fundraising Operations Action Launcher, edit the Account record page.
2. Save the changes.
3. Activate the changes on the Fundraising Operations app.
    
    Now you have buttons on the Action Launcher to start the flows.

Similarly, add flows or other actions to the Action Launcher on any record page and in any Fundraising app.