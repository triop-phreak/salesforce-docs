---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b43b51e648e71bf3564e2443869c6d23aed6191bc00aee206b7096a90737c386
title: Site.comIP Restrictions Overview
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/siteforce_ip_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.siteforce_ip_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 78233e61f6324ce23ef6c3aed045abef3970bb2c593eec9a872c35d00a656d95
description: Every computer has a unique IP address that it uses to identify itself. Using IP restrictions, you can define a range of permitted IP addresses for the pages, folders, and assets in your site to control visitors' access.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Site.comIP Restrictions Overview

Every computer has a unique IP address that it uses to identify itself. Using IP restrictions, you can define a range of permitted IP addresses for the pages, folders, and assets in your site to control visitors' access.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available for purchase in: <strong>Enterprise</strong>, <strong>Performance</strong>, and
              <strong>Unlimited</strong> Editions
            </p>
            <p style="margin-bottom:0;">Available (with limitations) in:
              <strong>Developer</strong> Edition
            </p>
          </td>

        </tr>
      </tbody>
    </table>

For example, let's say you have a site page that lists all employees by department. You don't want people outside your organization to view this sensitive information. By restricting the permitted IP addresses to your organization's IP range—say, 112.122.0.1 to 112.122.0.123—you ensure that no other site visitors can view the page.

When you define IP restrictions for:

- A parent page template, all child page templates and template-based pages inherit the restrictions.
- A folder, all subfolders and assets within the folder inherit the restrictions.
- The entire site, all site items inherit the restrictions.

For any item that inherits IP restrictions, you can add additional IP restrictions to further narrow the permitted IP range.

And if a user is denied access to a page, you can redirect them to another page, such as a user-friendly error page.

- **[Add IP Restrictions in Site.com](https://help.salesforce.com/s/articleView?id=platform.siteforce_ip_set.htm&release=264.0.0&type=5)**  
    Control site visitors' access to the pages, page templates, folders, and assets in your site by setting the range of permitted IP addresses.
- **[Editing, Disabling, and Deleting IP Restrictions in Site.com](https://help.salesforce.com/s/articleView?id=platform.siteforce_ip_manage.htm&release=264.0.0&type=5)**  
    After you create an IP restriction for a Site.com site, you can edit the address range, briefly disable the IP restriction (say, to allow temporary access to a page), or delete the restriction entirely.

#### See Also

- [Add IP Restrictions in Site.com](https://help.salesforce.com/s/articleView?id=platform.siteforce_ip_set.htm&release=264.0.0&type=5 "Control site visitors' access to the pages, page templates, folders, and assets in your site by setting the range of permitted IP addresses.")
- [Editing, Disabling, and Deleting IP Restrictions in Site.com](https://help.salesforce.com/s/articleView?id=platform.siteforce_ip_manage.htm&release=264.0.0&type=5 "After you create an IP restriction for a Site.com site, you can edit the address range, briefly disable the IP restriction (say, to allow temporary access to a page), or delete the restriction entirely.")