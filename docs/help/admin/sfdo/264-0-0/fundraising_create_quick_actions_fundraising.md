---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 89ad4039f63b8e1f39658dab5a690c44211d8f15b9e35698dc42fc859fd80fc5
title: Create Quick Actions for Fundraising in Nonprofit
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/fundraising_create_quick_actions_fundraising.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.fundraising_create_quick_actions_fundraising.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ea0bf3c4fbbcbbaca280bc3255bee2560e43cea76f680e597f968c21f32989a0
description: To create quick actions in your Fundraising apps, create Action Launcher deployments.
products:
  - Nonprofit
release: "264"
---
# Create Quick Actions for Fundraising in Nonprofit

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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2233e95">REQUIRED EDITIONS</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d2233e95 ">Available in: Lightning Experience</td>

        </tr>
        <tr class="">
          <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d2233e95 ">
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and
              <strong>Developer</strong> Editions with Nonprofit Cloud
            </p>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2233e141">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d2233e144">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d2233e141 ">To create quick actions:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d2233e144 ">
            <p>Customize Application</p>
            <p>AND</p>
            <p>Modify All Data</p>
            <p>AND</p>
            <p style="margin-bottom:0;">Fundraising_Admin permission set group</p>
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