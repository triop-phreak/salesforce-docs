---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e1573c051ab2d8dfc5fb62386a01b755a829e1a63f386f52680388baf84a287
title: Create a Partner Enablement Program
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/enablement_partner_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.enablement_partner_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 024064dcd2a8e95f826bd32eb74aaeec25bfe502561e672f89e2ac5268316246
description: Create an Experience Cloud site from a supported template that uses the Enablement pages and components. Then set up your program in Program Builder.
products:
  - Sales Cloud
  - Sales Enablement
release: "264"
---
# Create a Partner Enablement Program

Create an Experience Cloud site from a supported template that uses the Enablement pages and components. Then set up your program in Program Builder.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Partner Enablement is available in <strong>Developer</strong> Edition with a limited number of add-ons. It is also available with Sales, Service, or the Salesforce Platform in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong> Editions for an additional cost. A <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;language=en_US" target="_blank">supported PRM add-on license</a> is required.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8411e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8411e64 ">To create a Partner Enablement program:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8411e64 ">
              <p>Design and Deliver Enablement Programs </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Create and Set Up Experiences OR
                Customize Application OR Member of a supported Experience Cloud site</p>
            </td>
          </tr>
        </tbody>
      </table>

Before you create an Experience Cloud site and Partner Enablement program, review [Considerations for Partner Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_partner_considerations.htm&release=264.0.0&type=5 "In general, Partner Enablement programs in supported Experience Cloud sites behave similarly to sales programs in Lightning Experience. Some details for creating and launching Partner Enablement programs are different, and other considerations apply when you’re getting started with a supported Experience Cloud site.") for details about required permissions and supported sites.

1. Assign permissions for Partner Enablement admins and partner users.
2. Add Enablement pages and components to a supported Experience Cloud site.
3. In Program Builder, create a program and select the site.
    1. On the Enablement Programs page, click **New**.
    2. Select the **Partner Enablement** tile.
    3. For Experience Cloud Site, search for the site where you want to publish the program.
    4. Complete the program with titles, descriptions, outcomes, milestones, and exercises, and then save and publish the program.
4. Assign the program to specific partner users, or make the program available for partner users to self-enroll.

#### See Also

- [Enablement Components and Pages in Experience Cloud Site Templates](https://help.salesforce.com/s/articleView?id=sales.enablement_partner_components.htm&release=264.0.0&type=5 "In Experience Builder, certain site templates include an Enablement section in the Components panel and Enablement pages in the Pages menu. A site developer can use these components and pages to show Partner Enablement programs, outcomes, milestones, and exercises in your Partner Relationship Management (PRM) experience.")
- [Guidelines for Assembling Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_programs_overview.htm&release=264.0.0&type=5 "With your Enablement measures planned and implemented, and your content ready to go, bring all the ingredients together in Program Builder. Organize your programs appropriately to help users have efficient, enjoyable experiences that help them achieve outcomes and milestones. Write helpful and instructive titles and descriptions for users who take your programs.")
- [Assign Permissions to Your Enablement Team](https://help.salesforce.com/s/articleView?id=sales.enablement_setup_assign_perms.htm&release=264.0.0&type=5 "Assign permissions to Enablement team members and users for managing programs, managing content, and taking programs. Give access to Enablement admins to access objects and fields when creating measures. Some options and settings are different depending on whether you’re working with Enablement Lite, full Enablement, or Partner Enablement programs.")
- [Launching Enablement Programs](https://help.salesforce.com/s/articleView?id=sales.enablement_publish_assign_parent.htm&release=264.0.0&type=5 "After you develop programs and measures in a sandbox, deploy them to production. Make Enablement programs available to users by publishing programs, assigning programs to users directly, and sharing programs so uses can self-enroll.")
- [User License and Experience Cloud Template Support for Partner Relationship Management](https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&language=en_US)
- [Create an Experience Cloud Site](https://help.salesforce.com/s/articleView?id=experience.networks_creating.htm&language=en_US)