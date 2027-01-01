---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e52f43e1e045f6ffde5c42cf6b85f703d945854b6e806650865a4b66b81f4589
title: Use the Convert External User Access Wizard
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/customer_portal_access_wizard.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.customer_portal_access_wizard.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 82396c8e934b0b38aa9b5c3e87b1eb05b3eef673596eb127919f32fd089fc2b8
description: In production orgs created before February 8, 2024 that enabled digital experiences before the “Enable Secure Roles Behavior and Update Sharing Group References in Production” release update was enforced Winter ’26, records that were previously accessible to Roles and Subordinates became available to Roles, Internal and Portal Subordinates. You can use the Convert External User Access wizard to not share records or folders with external users.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Use the Convert External User Access Wizard

In production orgs created before February 8, 2024 that enabled digital experiences before the “Enable Secure Roles Behavior and Update Sharing Group References in Production” release update was enforced Winter ’26, records that were previously accessible to Roles and Subordinates became available to Roles, Internal and Portal Subordinates. You can use the Convert External User Access wizard to not share records or folders with external users.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Applies to: <a href="https://help.salesforce.com/s/articleView?id=experience.exp_cloud_basics_glossary.htm&amp;language=en_US" target="_blank">LWR, Aura, and Visualforce sites</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d59370e81">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d59370e81 ">To use the Convert External User Access Wizard:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d59370e81 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note In all orgs created on February 8, 2024 or later and in all orgs that enabled digital experiences after Winter ’26, records shared with the Roles and Internal Subordinates group through sharing rules or other mechanisms remain accessible only to internal users. You aren’t required to use the Convert External User Access Wizard to secure access.

1. From Setup, in the Quick Find box, enter Digital Experiences, and then select **Digital Experiences** | **Settings**.
2. Click the **Convert Site Member Access** link.
3. Select the checkboxes next to the sharing rules that you want to convert to Roles and Internal Subordinates. If there are no sharing rules to convert but you want to convert the access level for folders, proceed to the following step.
4. Click **Next**.
5. Select the checkboxes next to the folders whose access levels you want to change to Roles and Internal Subordinates.
    
    The wizard doesn't convert folders that are accessible to all users or accessible to public groups. You must manually update the access levels on those folders.
    
    A particular folder can display on multiple rows in the wizard, for example a row for each Role, Internal and Portal Subordinates category to which a folder is shared.
6. Click **Next**, then click Save to apply your changes.

The Convert External User Access Wizard doesn’t convert access for these features or sharing mechanisms:

- Manual sharing
- Apex managed sharing
- Public groups
- Queues
- List views

For information on manually updating access to the Roles and Internal Subordinates category, see [Considerations for the Convert External User Access Wizard](https://help.salesforce.com/s/articleView?id=platform.customer_portal_access_wizard_considerations.htm&release=264.0.0&type=5 "Keep these considerations and limitations in mind when using the Convert External User Access Wizard.").

#### See Also

- [Configure Digital Experiences Settings](https://help.salesforce.com/s/articleView?id=experience.exp_cloud_settings.htm&type=5&language=en_US)