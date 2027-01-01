---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 21dac78805857468637a2d986d23f05f9e471a92db4d55364465b443663d0939
title: Manage Licenses for Installed Packages
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/distribution_managing_licenses.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.distribution_managing_licenses.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ce3b8bfed3761f1ead6c135b24c392a91e7d6248c5fcae4b6ea9e4246fee3030
description: When you install a licensed managed package from AppExchange, you purchase a certain number of licenses from the provider. You can assign each license to a user within your org. If you assign all available licenses, but want to grant licenses to additional users, you can reassign a license, or purchase more. To get more licenses, contact the provider of the managed package.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Manage Licenses for Installed Packages

When you install a licensed managed package from AppExchange, you purchase a certain number of licenses from the provider. You can assign each license to a user within your org. If you assign all available licenses, but want to grant licenses to additional users, you can reassign a license, or purchase more. To get more licenses, contact the provider of the managed package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic (not available in all orgs)</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d167395e80">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d167395e80 ">To manage licenses for an installed package:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d167395e80 ">Manage Package Licenses</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note If you purchased a site license or if the managed package isn’t licensed, Salesforce assigns licenses to all your users and you can’t manage licenses. Your users can use the package as long as they have the appropriate permissions.

1. From Setup, enter Installed Packages in the Quick Find box, then select **Installed Packages**.
2. Click **Manage Licenses** next to the package. To assign licenses for a package, you must have access to the package and at least one available license.
    1. To assign licenses to more users, click **Add Users**.
    2. To remove a license from a user, click **Remove** next to the user's name. To remove licenses from multiple users, click **Remove Multiple Users**.
    3. Click any column heading to sort the users in ascending order using the data in that column. Click the heading again to sort in descending order.
    4. If available, select **fewer** or **more** to view a shorter or longer display list.

#### See Also

- [Assign Licenses for Installed Packages](https://help.salesforce.com/s/articleView?id=xcloud.distribution_assigning_user_licenses.htm&release=264.0.0&type=5 "To give users access to a package that you installed, assign licenses in Setup. If you purchased a site license or if the managed package isn't licensed, Salesforce assigns licenses to all your users and you can’t manage licenses. Your users can use the package as long as they have the appropriate permissions.")
- [Remove Licenses for Installed Packages](https://help.salesforce.com/s/articleView?id=xcloud.distribution_removing_user_licenses.htm&release=264.0.0&type=5 "If an individual or group at your company no longer needs access to a package, you can remove their licenses so they’re available for others to use.")
- [Respond to License Manager Requests](https://help.salesforce.com/s/articleView?id=xcloud.distribution_license_manager_requests.htm&release=264.0.0&type=5 "A license manager is a Salesforce org that tracks all Salesforce subscribers installing a particular AppExchange package.")