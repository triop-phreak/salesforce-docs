---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7e864c1634edb168959eee90f622a8331a9d4f5bf96f7a5043aab5ddec6693e5
title: Test Your Self-Registration Process
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/external_identity_self_registration_test.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.external_identity_self_registration_test.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 841e661990e2ea210b632bd9d8ec194e7d272d4718ffc13deb5a45ede0070c89
description: When you configure self-registration, or change your self-registration process or page, test the process to make sure it works.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Test Your Self-Registration Process

When you configure self-registration, or change your self-registration process or page, test the process to make sure it works.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32782e49">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32782e49 ">To access Experience Workspaces:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32782e49 ">
              <ul>
                <li>Access Site Management OR Manage Sites OR Create and Set Up Sites</li>
                <li>AND is a member of the site</li>
              </ul>
            </td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32782e49 ">To create and edit Visualforce pages:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32782e49 ">Customize Application</td>
          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32782e49 ">To edit Apex classes:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32782e49 ">
              <ul>
                <li>Author Apex</li>
                <li> AND Customize Application</li>
              </ul>
            </td>
          </tr>
        </tbody>
      </table>

1. If you don't have it handy, find your site URL.
    1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites**.
    2. Next to your site name, click **Workspaces**.
    3. Click **Administration**.
        
        The Administration page opens on the Settings tab.
2. Sign up a new user.
    1. Right-click on your site URL and open it in a private (incognito) browser.
        
        Your site's login page opens.
    2. On the login page, click the prompt to register a new user. Depending on your login page, this prompt looks different. For example, it can say **Not a member?** or **Sign Up**.
    3. Enter registration information for a test user. Use your own contact information so you can test the self-registration process.
    4. Follow the prompts to register the test user.
3. Check whether self-registration succeeded.
    1. From Setup, in the Quick Find box, enter Users, and then select **Users**.
        
        Your new user is listed.