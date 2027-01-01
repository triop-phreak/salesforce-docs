---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 62f58ab27b7dec69e1d1946c54f5e200e9033b6afa476b67cce8989e51c54adf
title: Setting Up Partner Connect as a Partner
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/pc_setting_up_partner_connect_partner.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.pc_setting_up_partner_connect_partner.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 867a8f24ba057c0ddad494431cd195a59712e1053eec793d6431eb910384e418
description: Set up Partner Connect (for Partners) in Salesforce Go.
products:
  - Partner Cloud
  - Cross Cloud
release: "264"
---
# Setting Up Partner Connect as a Partner

Set up Partner Connect (for Partners) in Salesforce Go.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>,&nbsp;<strong>Performance</strong>, and <strong>Unlimited</strong> Editions in Agentforce for Sales with Partner Ecosystem Management - Members, Partner Ecosystem Management - Login and <a href="https://help.salesforce.com/s/articleView?id=slack.prm_support_license_template.htm&amp;type=5&amp;language=en_US" target="_blank">PRM add-on license</a>. Partners aren’t required to purchase any licenses to use Partner Connect.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d5547e71">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d5547e71 ">To set up Partner Connect (for Partners) (Beta)</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d5547e71 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From the gear icon, select Salesforce Go.
2. Search for Partner Connect (for Partners) (Beta) on the Salesforce Go Home page.
3. Turn on Partner Connect (for Partners) (Beta).
4. Create a Salesforce integration user:
    
    1. Click **Go to Setup**.
    2. On the Users page, click New User.
    3. Fill in the required fields in the General Information section.
    4. In the Email field, enter the email address of the vendor admin.
    5. For User License, select Salesforce Integration.
    6. Save the user details.
    
    The vendor admin receives an email with a link to create a password for the integration user, which they use to complete Partner Connect setup in their org.
5. Return to the Salesforce Go setup page and mark the step as complete.
6. Follow the instructions on the setup page to assign permissions to the integration user.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-partner_cloud-264-0-0-production-enus/54b25c0e-6536-4ff0-aadd-b2ecaa96092f/images/icon_note.png)
    
    Note To share specific objects or configure field-level access, create a custom permission set instead of using the default permissions. Limit the integration user’s access to only the objects and fields that are synced between the vendor and partner.
7. Add the Synced Record Preview component to the record pages:
    1. Click **Manage**.
    2. Click **Open in App Builder** for the object whose record page you want to modify.
    3. In Lightning App Builder, search for Synced Record Preview.
    4. Drag the component to your preferred location on the page layout.
    5. Save your changes.
    6. Return to the setup page and mark this step as complete.