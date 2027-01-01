---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b0fdb6b49b03f312b57013282224039c40c7c65c63591a2afe4584359f76efde
title: Troubleshoot Delegated Authentication Login Errors
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/users_viewing_single_signon_errors.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.users_viewing_single_signon_errors.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2c2c6ccb750d3e61bab02261bbf02f94bd9165e88f835ca38549fbb43ab4acb3
description: Troubleshoot login errors by viewing the delegated authentication error history.
products:
  - Security
release: "264"
---
# Troubleshoot Delegated Authentication Login Errors

Troubleshoot login errors by viewing the delegated authentication error history.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d27986e39">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d27986e39 ">To view Single Sign-On login errors:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d27986e39 ">Modify All Data</td>

          </tr>
        </tbody>
      </table>

1. From [Setup](https://help.salesforce.com/s/articleView?id=xcloud.basics_nav_setup.htm&type=5&language=en_US), use the Quick Find box to find and select **Delegated Authentication Error History**.
2. For the 21 most recent login errors, you can view the user's username and login time, and the reason for the error.

#### See Also

- [Single Sign-On](https://help.salesforce.com/s/articleView?id=xcloud.sso_about.htm&release=264.0.0&type=5 "Single sign-on (SSO) is an authentication method that enables users to access multiple applications with one login and one set of credentials. For example, after users log in to your org, they can automatically access all apps from the App Launcher. You can set up your Salesforce org to trust a third-party identity provider to authenticate users. Or you can configure a third-party app to rely on your org for authentication.")