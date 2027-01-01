---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e001184d1037e14aaef588caf7a62b5a795503b6d0f7c52d1c2b8acd79f16160
title: Donor Support Profiles in Education
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_fundraising_manage_donor_support_profiles.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_manage_donor_support_profiles.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fbdfc355e10cd817108a90d5d2c8f44187d7327a63e5e74d218d5483044f1cfb
description: The Donor Support Profile helps you provide fast and personal support to donors.
products:
  - Education Cloud
release: "264"
---
# Donor Support Profiles in Education

The Donor Support Profile helps you provide fast and personal support to donors.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d124695e38">REQUIRED EDITIONS</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d124695e38 ">Available in: Lightning Experience</td>

          </tr>
          <tr class="">
            <td data-label="REQUIRED EDITIONS" class="slds-cell-wrap" style="vertical-align:top;" headers="d124695e38 ">
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                and <strong>Developer</strong> Editions with Education Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d124695e87">User Permissions Needed</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d124695e90">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d124695e87 ">To customize the Donor Support Profile:</td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d124695e90 ">
              <p style="margin-bottom:0;"><a href="https://help.salesforce.com/s/articleView?id=sfdo.ec_fundraising_editions_and_permissions.htm&amp;release=264.0.0&amp;type=5" title="Review the supported products and editions for Fundraising. Then check out how your product handles permissions and how to assign them.">Modified Education
                  Cloud Full Access permission set</a></p>
            </td>

          </tr>
        </tbody>
      </table>

The Donor Support Profile is an Account page in the Fundraising Operations app that's customized to contain pertinent information about gift commitments, one-time gifts, commitment installments, alerts, and event timeline on a donor or a prospect. This comprehensive view helps support staff to understand and help their donors. You can customize both Person Accounts (for individual donors) and Business Accounts (for households and partners). Customize the profile to meet the unique needs of your org and the preferences of your support staff. Use the Donor Support Profile as a one-stop-shop for helping constituents with their account, donations, and commitments.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note Person accounts were not built to work with Nonprofit Success Pack and therefore, are not supported for use with NPSP. If Person Accounts are not already enabled in your org, don't enable them. Once you turn on Person Accounts in your organization, you can't turn the feature off. See NPSP and Person Accounts in [NPSP FAQ](https://help.salesforce.com/s/articleView?id=sfdo.npsp_faq.htm&language=en_US).

## Design a Donor Support Profile

Customize the Donor Support Profile to meet the unique needs of your org and support staff.

You can configure the donor profile any way you want. However, we recommend this configuration.

1. On the Fundraising Operations app, edit the account page with the Lightning App Builder.
2. Change the page layout template to **Three Regions**.
3. Replace the Highlights Panel with the Summary Card at the top left of the page.
4. Customize the Summary Card with the fields that are most helpful to your org's support staff.
5. Add a Timeline component below the Summary Card.
6. Customize the Timeline or use the included Fundraising Timeline configuration.
7. At the top of the center pane, add the Action Launcher.
8. Select an Action Launcher Deployment that contains the quick actions that are most useful to the support staff. Pause Installment, Upgrade/Downgrade, and Cancel Installment are recommended actions to be included.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)
    
    Note Ask your administrator to create the Action Launcher Deployment that you need if it doesn’t already exist.
9. On the Page Tabs component, add and configure the tabs for Overview, Gift Commitments, One-time Gifts, Cases, Donor Household, and Donor Details.
10. At the top right of the page, add a Flexcard component and configure it to show recent record alerts.
11. Below the Recent Items pane, add the Related Records Detail Display component and configure it to show the upcoming and overdue gift commitment installments.

## How to Use the Donor Support Profile

Quickly address constituent requests with an easy-to-navigate page.

Constituent support officers can use the Donor Support Profile to perform service processes for donors, prospective donors, volunteers, or other constituents in an efficient and accurate manner. Support processes that are accessible from the Donor Support Profile include:

- Receive and respond to requests from existing or prospective donors.
- Search for information to answer queries of existing or prospective donors.
- Use the Recent Items Flexcard component to see and address the alerts for action needed for the constituent.
- Use the timeline to see or create new cases, gift commitments, gift transactions, opportunities, and email messages.
- Use the page tabs to:
    - Search for the donor record to match incoming interactions.
    - Update contact information of constituents.
    - Update constituent communication preferences.
    - Verify payment instrument details for gift transactions.
- Use the Action Launcher buttons to perform requested support actions, such as:
    - Update constituent payment methods and payment information.
    - Update the amounts or dates of a gift commitment schedule.
    - Pause and resume a gift commitment schedule.
    - Cancel one or more gift commitment installments.
    - Close a gift commitment.

SEE ALSO:

- [Action Launcher](https://help.salesforce.com/s/articleview?id=ind.the_action_launcher_component.htm&type=5)
- [Configure Record Alerts in Lightning Experience](https://help.salesforce.com/s/articleview?id=ind.record_alerts_lightning.htm&type=5)
- [Create Quick Actions in Fundraising](https://help.salesforce.com/s/articleview?id=sfdo.fundraising_set_up_fundraising.htm)
- [Record Alerts](https://help.salesforce.com/s/articleview?id=ind.record_alerts.htm&type=5)
- [Show Donor Information in a Summary Card](https://help.salesforce.com/s/articleview?id=sfdo.npc_fr_set_up_configure_fundraising.htm&type=5)
- [Timeline](https://help.salesforce.com/s/articleview?id=ind.timeline.htm&type=5)