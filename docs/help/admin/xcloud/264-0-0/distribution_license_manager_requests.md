---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b87638b516af6e1229b36aecc42bfea55f466194c09a225d265eef2d6d5cc7ee
title: Respond to License Manager Requests
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/distribution_license_manager_requests.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.distribution_license_manager_requests.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 577aa09ba28b298faa5962a30573a450be39a9cb17e30e07fca32cba33465902
description: A license manager is a Salesforce org that tracks all Salesforce subscribers installing a particular AppExchange package.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Respond to License Manager Requests

A license manager is a Salesforce org that tracks all Salesforce subscribers installing a particular AppExchange package.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59220e39">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59220e39 ">To respond to registration requests:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59220e39 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

Salesforce admins can choose to designate another org as the license manager for their packages. The license manager doesn’t need to be the same org as the one from which the package is managed. To choose another org as the license manager, all you need is an email address (not a Salesforce username). If a Salesforce admin selects a third-party license manager and enters your email address, you’ll receive a license management request in email.

To respond to a registration request:

1. Click the link in the license management request email. This displays the registration request in the requestor's Developer Edition org.
2. Click **Accept** to complete the registration process. Alternatively, click **Reject** to decline the request and close the browser. This action prevents you from using the link again. If you accept the request, you authorize Salesforce to automatically create records in your Salesforce org to track information about this package. Choosing a license manager org is permanent and can’t be changed.
3. Enter the username and password for the Salesforce org you want to use to manage licenses for this package. A license manager can be any Salesforce org that has installed the free License Management Application (LMA) from AppExchange.
4. Click **Confirm**.

#### See Also

- [Manage Licenses for Installed Packages](https://help.salesforce.com/s/articleView?id=xcloud.distribution_managing_licenses.htm&release=264.0.0&type=5 "When you install a licensed managed package from AppExchange, you purchase a certain number of licenses from the provider. You can assign each license to a user within your org. If you assign all available licenses, but want to grant licenses to additional users, you can reassign a license, or purchase more. To get more licenses, contact the provider of the managed package.")