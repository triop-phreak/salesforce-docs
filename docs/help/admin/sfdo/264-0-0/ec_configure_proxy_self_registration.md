---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3c1b2126354eeffb929ad5bcce7d5151ea3c16f0a63bca99853c264d425c408f
title: Configure Proxy Self-Registration
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_configure_proxy_self_registration.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_proxy_self_registration.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89c627c3d1a505e66f4fab30761a5a43c88fa560c53a7a3516e5c98089afda3d
description: Set up your proxy portal so that when a student adds a proxy, the proxy self-registers. Setup includes enabling standard external profiles, configuring the registration page, and creating email templates. Registered proxies join your Experience Cloud site directly from the login page.
products:
  - Education
release: "264"
---
# Configure Proxy Self-Registration

Set up your proxy portal so that when a student adds a proxy, the proxy self-registers. Setup includes enabling standard external profiles, configuring the registration page, and creating email templates. Registered proxies join your Experience Cloud site directly from the login page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d86534e77">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d86534e77 ">To configure emails for proxies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d86534e77 ">
              <p>Education Cloud Full Access permission set</p>
              <p>AND</p>
              <p>Access Drag-and-Drop Content
                Builder permission set</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Manage Public Lightning Email Templates permission
                set</p>
            </td>

          </tr>
        </tbody>
      </table>

To configure proxy self-registration:

1. Give standard external profiles access to the portal.
    1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **Settings**.
    2. Under Role and User Settings, select **Allow using standard external profiles for self-registration, user creation, and login**.
    3. Save your changes.
2. Configure a self-registration page.
    1. From Setup, in the Quick Find box, enter All Sites, and then select **All Sites** under Digital Experiences.
    2. Do one of these actions:
        
        - To create an Experience Cloud site, see [Create an Education Portal](https://help.salesforce.com/s/articleView?id=sfdo.ec_create_an_education_portal.htm&language=en_US).
        - To use an existing Experience Cloud site, click **Workspaces** for the site.
    3. Under My Workspaces, click **Administration**.
    4. Select **Login & Registration**.
    5. In the Registration Page Configuration section, select **Allow customers and partners to self-register**.
    6. Make sure that the profile is **Customer Community Plus User** or **Customer Community Plus Login User**.
    7. Select an account.
    8. Save your changes.