---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a98bc5d345b6de540e72d75325d5e5f6ec13a7f0ccdf9080cb6c5575435c764c
title: Troubleshoot Access Issues for Guest Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/admin_troubleshoot_external_guest.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.admin_troubleshoot_external_guest.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5b4933055738f3e556c6f61d4a58fbfd94d72e49f8bfffaa31dd8573376cacd2
description: If unauthenticated guest users don’t see the correct data in your Experience Cloud sites, work through these steps to identify and fix the problem.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Troubleshoot Access Issues for Guest Users

If unauthenticated guest users don’t see the correct data in your Experience Cloud sites, work through these steps to identify and fix the problem.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">The available user and data management options vary according to which Salesforce edition you have.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d51080e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d51080e60 ">To access features or complete tasks mentioned in this topic:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d51080e60 ">See the related Help documentation.</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note If you think that guest users have access to records and data that they shouldn’t have, [deactivate the site](https://help.salesforce.com/s/articleView?id=experience.networks_unpublish.htm&type=5&language=en_US) and [public guest user access](https://help.salesforce.com/s/articleView?id=platform.community_builder_page_access_settings.htm&release=264.0.0&type=5 "Set the public access level to your Experience Builder site, and set page-specific access to your site pages.") as you identify the issue.

![Diagram representing steps for troubleshooting guest user access issues.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/access/images/troubleshoot_guest_access.png)

1. Review the guest user’s profile for the specific Experience Cloud site. Make sure that the user has the correct permissions for your business needs.
2. Review guest user sharing rules on the Sharing Settings Setup page. Guest user sharing rules are the only way to open up record access to guest users. Make sure that existing guest user sharing rules target the correct records. If necessary, you can create a new sharing rule to open up read access to guest users.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note You can also use the Guest User Sharing Rule Access Report in Setup to see what data is accessible to guest users per site.
3. For user visibility, review the **Let guest users see other members of this site** setting. This setting controls whether user sharing is available for guest users on a site-by-site basis.

#### See Also

- [Securely Share Your Experience Cloud Sites with Guest Users](https://help.salesforce.com/s/articleView?id=platform.networks_secure_community.htm&release=264.0.0&type=5 "Experience Cloud sites help you connect with customers and partners. When building your site, you can use various settings and permissions to protect your data and your customers’ data, and publicly share the site with guest users. Keeping your data secure is a joint effort between you and Salesforce.")
- [Review Guest User Object, Record, and Field Access for Sites](https://help.salesforce.com/s/articleView?id=platform.networks_guest_user_access_verification.htm&release=264.0.0&type=5 "When you allow public access to your Experience Cloud sites, make sure that unauthenticated guest users are able to access only the data that you want them to access. Use the Guest User Sharing Rule Access Report page in Setup to quickly see what objects, records, and fields are accessible to your guest users using guest user sharing rules. Experience Cloud sites are used in many ways. While the Guest User Sharing Rule Access Report page evaluates your configuration and flags potentially misconfigured sharing rules, only you know your site’s business needs. Carefully decide which records and fields are accessible to your guest users.")