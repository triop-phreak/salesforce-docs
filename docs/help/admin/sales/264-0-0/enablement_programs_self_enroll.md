---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0435bf473c03577fa78b9bfa4d4cabed36b4d4f21cc382b150a5648340ee7d53
title: Share Enablement Programs So Users Can Self-Enroll
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_programs_self_enroll.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_programs_self_enroll.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c6f8dee40c61cd09994df19e6c336c4024b5f977962c635bec932b2fa6f0d464
description: To make an Enablement program available to users so they can enroll at their own convenience, enable self-enrollment in Program Builder. Then, share a program with specific users, groups, or roles. Users can find programs that are shared with them and start taking the program when they’re ready.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Share Enablement Programs So Users Can Self-Enroll

To make an Enablement program available to users so they can enroll at their own convenience, enable self-enrollment in Program Builder. Then, share a program with specific users, groups, or roles. Users can find programs that are shared with them and start taking the program when they’re ready.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Einstein 1 Sales Edition</strong> Editions for an additional cost</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Enablement Lite is available with Sales in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Partner Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions for an additional cost. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;language=en_US" target="_blank">supported PRM add-on license</a> is required.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8186e100">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8186e100 ">To share programs for self-enrollment:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8186e100 ">
              <p>Design and Deliver Enablement Programs</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Design and Deliver Enablement Lite
                Programs</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Enablement Programs**.
2. Create or edit a program and enable self-enrollment.
    1. In Program Builder, turn on **Users Can Self-Enroll**.
        
        ![Program Builder, showing the Users Can Self-Enroll option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-enablement-264-0-0-production-enus/faa46196-3f54-49d8-8d7a-71a19e13e294/enablement/images/enablement_pb_enroll.png)
    2. Save and publish the program.
3. Share the published program with users.
    1. On the Enablement Programs page, open the dropdown menu for the published program that you want to share or navigate to the program’s record detail page.
    2. Click **Sharing**.
        
        ![The Enablement Program record detail page, showing the Sharing option](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-enablement-264-0-0-production-enus/faa46196-3f54-49d8-8d7a-71a19e13e294/enablement/images/enablement_program_sharing.png)
    3. In the Share window, search for the user, group, or role that you want to make the program available to. For access level, select **Read Only**, and then save.
    4. For access level, select **Read Only**.
    5. Save your changes.

#### See Also

- [Considerations and Limitations for Enrolling Users in Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_assignments_guidelines.htm&release=264.0.0&type=5 "When you assign users to an Enablement program, certain factors can determine how assignments behave, such as permissions, assignment and selection limits, filters, and the user’s time zone. These factors can also affect users who self-enroll in programs.")
- [Take Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_program_complete.htm&release=264.0.0&type=5 "You can take Enablement programs when an Enablement admin assigns you to a program or shares a program with you for self-enrollment. Take an assigned program starting at 12 AM on the start date, or take a self-enrolled program anytime after you enroll.")
- [Enablement Components and Pages in Experience Cloud Site Templates](https://help.salesforce.com/s/articleView?id=sales.enablement_partner_components.htm&release=264.0.0&type=5 "In Experience Builder, certain site templates include an Enablement section in the Components panel and Enablement pages in the Pages menu. A site developer can use these components and pages to show Partner Enablement programs, outcomes, milestones, and exercises in your Partner Relationship Management (PRM) experience.")