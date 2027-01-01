---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 11b2406d4f9d4c2228f6ad35a5e6f55798af8ac3a9d9926d8a1e06ef86c19130
title: Grant Portal Super User Access to Partner and Customer Users
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_customer_super_user_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_customer_super_user_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 412d7abbaccab16bf33dcb64397d1510527d8c0e222a79c6ab43b88389510516
description: Enable super user access so that users with Partner Community or Customer Community Plus licenses in your sites can access more records and data.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Grant Portal Super User Access to Partner and Customer Users

Enable super user access so that users with Partner Community or Customer Community Plus licenses in your sites can access more records and data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;type=5&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d44505e85">User
                Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d44505e85 ">To enable Partner Super User or Portal Super User Access:</td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d44505e85 ">Customize Application</td>

            </tr>
          </tbody>
        </table>

## Super User Access for Partner Users

Partner super users can get insights into the records of other partner users who are at their role level or below them in the account role hierarchy. Super users can access records according to their level of permissions. For example, if a manager with full access to cases is granted Super User Access, then they can view and edit cases of other managers and their direct reports. A different manager who has read-only access to cases can only view the cases of other managers and their direct reports, even as a Super User.

A few things to consider before you grant super user access to users.

- Select the **Enable Partner Super User Access** setting in your Digital Experience settings before granting access to individual partner users. To disable super user access, deselect **Enable Partner Super User Access**. If you re-enable this feature, all users who were assigned super user access previously get super user access again.
- Partner super users can't grant Super User access to another partner user.
- Partner super user access applies only to cases, leads, custom objects, and opportunities.
- Partner super users have access based on their user permissions.
- <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <colgroup>
                  <col style="width:40%">
                  <col style="width:60%">
                </colgroup>
                <thead class="slds-text-title_caps ">
                  <tr class="">
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44505e167">Partner Super Users with Role</th>
                    <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d44505e170">Can Access Data Owned By or Shared With</th>
                  </tr>
                </thead>
                <tbody>
                  <tr class="">
                    <td data-label="Partner Super Users with Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d44505e167 ">Partner Executive</td>

                    <td data-label="Can Access Data Owned By or Shared With" class="slds-cell-wrap" style="vertical-align:top;" headers="d44505e170 ">
                      <ul>
                        <li>All partner users and partner super users in the same role</li>

                        <li>Manager and User roles below them in the hierarchy</li>

                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Partner Super Users with Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d44505e167 ">Partner Manager</td>

                    <td data-label="Can Access Data Owned By or Shared With" class="slds-cell-wrap" style="vertical-align:top;" headers="d44505e170 ">
                      <ul>
                        <li>All partner users and partner super users in the same role</li>

                        <li>User roles below them in the hierarchy</li>

                      </ul>
                    </td>

                  </tr>
                  <tr class="">
                    <td data-label="Partner Super Users with Role" class="slds-cell-wrap" style="vertical-align:top;" headers="d44505e167 ">Partner User</td>

                    <td data-label="Can Access Data Owned By or Shared With" class="slds-cell-wrap" style="vertical-align:top;" headers="d44505e170 ">All partner users and partner super users in the same role (User roles only)</td>

                  </tr>
                </tbody>
              </table>
- Use this information to grant super user access to users with Partner Community licenses.

1. View the contact record for the user on the partner account.
2. If you're using Salesforce Classic, click **Manage External Account**, then choose **Enable Super User Access**, and click **OK**.
3. If you're using Lightning Experience, click the dropdown menu and select **Enable Super User Access**.

## Super User Access for Customer Users

The Portal Super User permission lets users with the Customer Community Plus license do the following on your accounts.

- View, edit, and transfer cases to other Customer Community license users
- Create cases for contacts
- View and edit all contacts, whether communities-related or not
- View account details when they’re the contact on a case
- Run reports on all contacts, whether portal enabled or not
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)
    
    Note Requires Reports tab to be added to your site and the Run Reports permission.

Add the Portal Super User permission to a permission set and assign it to Customer Community Plus users. The permission set gives Customer Community Plus users access to their account and view and edit permission on the account cases and contacts without permission to manage other external users. When Customer Community Plus users with the Portal Super User permission create contacts, the ownership of those contacts defaults to the channel manager associated with the user’s account.

1. From Setup, enter Permission Sets in the Quick Find box, then select **Permission Sets**.
2. Either create or clone a permission set.
3. In the App Permissions section, add the Portal Super User permission.
4. Click **Save**.
5. Assign the permission set to your Customer Community Plus users by clicking **Manage Assignments** and then adding the appropriate users.

#### See Also

- [Configure Digital Experiences Settings](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_settings.htm&type=5&language=en_US)