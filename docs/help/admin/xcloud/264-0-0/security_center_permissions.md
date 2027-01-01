---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 50614fae699333811201833eb117ab48505e85950b437a2579fc51089d316c33
title: Enable Security Center Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/security_center_permissions.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.security_center_permissions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 69ac7d4554fbcaae59d18b208f0c0c38c6729b67eab97a78779e4fc0682f9dcb
description: To give new users access to Security Center in the app launcher, enable Security Center permissions. You can assign Security Center permissions from Profiles or Permission Sets in Setup.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Enable Security Center Permissions

To give new users access to Security Center in the app launcher, enable Security Center permissions. You can assign Security Center permissions from Profiles or Permission Sets in Setup.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small "><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the Security Center add-on license.</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available for free in: <strong>Developer</strong> Edition</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d55302e71">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55302e71 ">To view Security Center pages:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55302e71 ">View Security Center Pages</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d55302e71 ">To create and edit security policies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d55302e71 ">Manage Security Center</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note This content relates to Security Center. Read about Security Insights, Data Classification, and Who Sees What Explorer in [Own from Salesforce](https://help.salesforce.com/s/articleView?id=platform.own_from_salesforce.htm&type=5&language=en_US).

Enable Security Center permissions and features to streamline your admin security duties. To ensure that you can connect a child tenant to the parent tenant, make these updates in your parent and child orgs.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)

Note If any of the tabs in the Security Center App aren’t available, review the Tab Settings section within your profile in Setup. Ensure that those tabs aren’t set to Tab Hidden. Possible tabs include Dashboard, Connected Tenants, Alert Settings, Security Policies.

1. ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/images/icon_note.png)
    
    Note You can add the Security Center permissions to existing Profiles or Permission Sets, or you can add them to a new Permission Set that you create.
    
    From Setup, click any Profile or Permission Set, or create a Permission Set.
2. Under System Permissions, look for Manage Security Center and View Security Center pages. If a permission doesn’t appear, contact your account representative to enable the Security Center license.
    
    ![View Security Center pages permission](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-xcloud-setup-264-0-0-production-enus/a7463061-5a1b-4de0-9136-22903a5a841d/setup/images/sc_view_sc_pages.png)
3. Click **Edit**.
4. Select **Manage Security Center** and **View Security Center pages**.
5. Save your changes.
6. To assign Permission Sets to users, add an assignment from Manage Assignments.
7. To ensure that you can connect a child tenant to the parent tenant, update the permissions to both the parent and child orgs.
8. If Security Center is enabled for production but you want it in a sandbox, see [Push Updated Licenses to Sandbox Orgs](https://help.salesforce.com/s/articleView?id=xcloud.overview_licenses_and_sandbox.htm&type=5&language=en_US).