---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ee9e0e8d66bb4d840f525cd421b99b081d35f4b48cf31ae62c080bdfac198018
title: Set Up the Education Proxy Portal
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_education_proxy_portal.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_education_proxy_portal.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 38ef7f6f038fbe187c5d55b71239ed4c8e98e5f09f83cc8cbaf8f1f92286364a
description: Create and activate an Education Proxy Portal, assign proxy profiles, and then configure the portal to support delegated access. Support proxy scenarios across all educational levels. In K-12, parents can manage households, applications, and student information, while in higher education, designated proxies can securely access records and perform tasks that students delegate.
products:
  - Education
release: "264"
---
# Set Up the Education Proxy Portal

Create and activate an Education Proxy Portal, assign proxy profiles, and then configure the portal to support delegated access. Support proxy scenarios across all educational levels. In K-12, parents can manage households, applications, and student information, while in higher education, designated proxies can securely access records and perform tasks that students delegate.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud license and the Revenue Cloud Billing license</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d174717e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d174717e72 ">To set up the proxy portal:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d174717e72 ">
              <p>Education Cloud Full Access permission set</p>
              <p>AND</p>
              <p>Create and Set Up Experiences</p>
              <p>AND</p>
              <p style="margin-bottom:0;">View Setup and Configuration</p>
            </td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/images/icon_note.png)

Note To create an Experience Cloud site, first enable Digital Experiences for your org and register the domain. See [Enable Digital Experiences](https://help.salesforce.com/s/articleView?id=experience.networks_enable.htm&language=en_US). You’re also a site member, either as a Salesforce admin or as an Experience admin, publisher, or builder.

To set up the proxy portal for delegated access:

1. From Setup, in the Quick Find box, find and select **All Sites** under Digital Experiences.
2. On the Digital Experiences page, click **New**.
3. On the Lightning Experience guided flow, choose the **Education Proxy Portal** template.
    
    To develop a custom site, select **Build Your Own**.
4. Click **Get Started**.
5. Enter a site name, and then click **Create**.
6. Click **Administration**.
7. Click **Members**.
8. Add your proxy profiles to the Selected Profiles section.
9. Click **Settings**.
10. Click **Activate**, and then confirm the activation.
11. Apply additional customizations as required, then preview and publish the site. See [Customize Sites with Experience Builder](https://help.salesforce.com/s/articleView?id=experience.community_designer_overview.htm&language=en_US).

If errors occur when you create an Experience Cloud site, verify that these Apex classes are available in your org. To see your Apex classes, from Setup, in the Quick Find box, enter Apex Classes, and then select **Apex Classes**.

- `SiteLoginController`
- `SiteLoginControllerTest`
- `SiteRegisterController`
- `SiteRegisterControllerTest`

If your org doesn't have the required Apex classes, retrieve the missing classes from another org, such as a sandbox, and then deploy them to your org. See [Choose Your Tools for Developing and Deploying Changes](https://help.salesforce.com/s/articleView?id=platform.code_tools_ant.htm&language=en_US).

- **[Configure Proxy Self-Registration](https://help.salesforce.com/s/articleView?id=sfdo.ec_configure_proxy_self_registration.htm&release=264.0.0&type=5)**  
    Set up your proxy portal so that when a student adds a proxy, the proxy self-registers. Setup includes enabling standard external profiles, configuring the registration page, and creating email templates. Registered proxies join your Experience Cloud site directly from the login page.