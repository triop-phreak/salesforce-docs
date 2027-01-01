---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2050e70272843519f96c916f11389ae00fca9084219bd0a7bbd5d311fdc0924d
title: Show the Approval History on Application Pages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_task_admin_conf_community_record_page.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_task_admin_conf_community_record_page.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a09f6f117ecc0e549dc74cdadec464b7fcdffd1d59c6c8e9ac5dc4e94ef8a07c
description: Let constituents easily see which applications were approved or rejected by adding a related list to application pages on your license and permit site.
products:
  - Public Sector
release: "264"
---
# Show the Approval History on Application Pages

Let constituents easily see which applications were approved or rejected by adding a related list to application pages on your license and permit site.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d77793e63">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d77793e63 ">To customize or publish an Experience Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d77793e63 ">
              <p>Be a member of the site AND Create and Set Up Experiences</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Be a member of the site AND an experience admin, publisher, or builder in that
                site</p>
            </td>

          </tr>
        </tbody>
      </table>

On your site, the Approval History component shows the Approval History related list from the business license application or individual application record page. Before you configure your site to show constituents their approval history, make sure that you add the related list to those record pages. Also, include the Comments field as one of the first selected fields on the list. That way, constituents see the approver's comments in the Approval History component on the site. See [Customize Page Layouts with the Enhanced Page Layout Editor](https://help.salesforce.com/s/articleView?id=platform.layouts_customize_ple.htm&type=5&language=en_US).

1. In Experience Builder for your licenses and permits site, click ![Experience Cloud settings icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/experience_builder_settings_icon.png), and then select **Advanced**.
2. Select **Show all components**.
3. Close the Settings window.
4. From the Pages menu, select **New Page**, and then select **Object Pages**.
5. Select **Business License Application**, click **Create**, and then click **Create** again.
6. Drag the **Related List - Single** component on to the page.
7. In the Related List - Single properties panel, for Related List, select **Approval History**.
8. Repeat to create an individual application detail site page, and add the Approval History component to it.
9. Preview your changes and publish them to the site when you're ready.

![The Approval History component](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/public_sector_solutions/images/psc_lpisite_approval_history.png)