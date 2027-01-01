---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: a144fe3ddb567f38b869c6d8876fd41b6bc2b05808a046aff7368544f34e1f60
title: Extend Salesforce Customer Identity Sessions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/external_identity_manage_extend_sessions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.external_identity_manage_extend_sessions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 642a19939af2da5a895600d7f2a202a211e71c7e4458b2045efd5f03b832bfa9
description: Make it easy for your customers and partners to stay in your site with longer sessions and fewer logins. Allow users to remain logged in even after they close their browser. And keep them logged in for up to seven days of inactivity. To extend sessions, modify the use profile for the customers and partners in your site. You can also add more security when customers or partners log in by enabling device activation.
products:
  - Security
  - Cross Cloud
release: "264"
---
# Extend Salesforce Customer Identity Sessions

Make it easy for your customers and partners to stay in your site with longer sessions and fewer logins. Allow users to remain logged in even after they close their browser. And keep them logged in for up to seven days of inactivity. To extend sessions, modify the use profile for the customers and partners in your site. You can also add more security when customers or partners log in by enabling device activation.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d75650e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d75650e72 ">To edit session settings in profiles:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d75650e72 ">Manage Profiles and Permission Sets</td>

          </tr>
        </tbody>
      </table>

![Extend external identity sessions from Setup](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-identity-264-0-0-production-enus/e482eaae-1241-4ec4-8fc8-e2d93fe39892/identity/images/xid_extend_external_sessions.png)

1. From Setup, in the Quick Find box, enter Profiles, and then select **Profiles**.
2. Next to the customer or partner profile that you want to use as the basis for the new profile, click **Clone**.
3. Name the profile, and click **Save**.
4. Click **Session Settings**.
5. Under Session Settings, for Session Times Out After, select a timeout value.
    
    Extend the session length to make it easy for your customers and partners to stay in your site. You can extend session timeouts for customers and partners for up to seven days. When the session times out, the user must log in again.
6. To keep customers or partners logged in until they log out, select **Keep users logged in when they close the browser**.
    
    This setting lets customer and partner user sessions remain active until users log out of the site or when the session times out. If not selected, customers and partners are logged out when they close their browser.
7. To add more security when customers or partners log in, select **Enable device activation**.
    
    When selected, Salesforce requires customers and partners to verify their identity when they log in from a different browser or device. This option applies to the External Identity license and community licenses.
8. Click **Save**.