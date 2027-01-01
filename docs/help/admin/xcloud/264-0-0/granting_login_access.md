---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 964a1fa0c77ea46f5ca3cddbacfc6a33a6c047028600bfbf56059a38138a593f
title: Grant Login Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/granting_login_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.granting_login_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0837582c52984b646905f48b1ef9cbe2d5a6bfe678d675ee4d300c161599e4ca
description: If you need help resolving a problem, you can grant a Salesforce administrator or a support representative login access to your account.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Grant Login Access

If you need help resolving a problem, you can grant a Salesforce administrator or a support representative login access to your account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: all editions </p>
              <p style="margin-bottom:0;">Granting administrator access is available
                in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>,
                <strong>Developer</strong>, and <strong>Database.com</strong> Editions
              </p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d8632e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d8632e75 ">To view setup audit trail history:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d8632e75 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

By default, your company’s administrators can access your account without any action from you. If your organization requires users to grant login access to administrators, you can grant access for a specified duration. You can also grant access to a Salesforce support representative.

For security reasons, the maximum period for granting access is 1 year. After you grant access, administrators or support representatives can use your login and access your data to help you resolve problems.

1. At the top of any Salesforce page, click your image, and then click **Settings**.
    
    ![Settings link under user image](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/basics/images/personal_settings_access.png)
2. In the Quick Find box, enter Grant, and then select **Grant Account Login Access**.
3. To set the access expiration date for your company’s administrator or for Salesforce.com support, choose a value from the Access Duration picklist.
4. Save your work.

If an administrator, support representative, or publisher makes setup changes using your login, the setup audit trail lists the changes and the username. In some organizations, records of clicks made by an administrator logged in as you are also kept for auditing purposes.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note If your administrator has restricted access to certain support organizations, you can’t grant access to these organizations. Packaged application licenses can also prevent access.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-basics-264-0-0-production-enus/ae7c2ad1-25cf-4112-b7e1-5b69f3b1adc2/images/icon_note.png)

Note You can’t use the Grant Account Login Access feature to grant other general users access to your account.