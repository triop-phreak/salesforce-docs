---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 20e952f2c83f7b4b96c763631a1d20fc294fe7a698b50cf901ee2c492d2ae408
title: Assign Records Created by Guest Users to a Default User in the Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/networks_assign_guest_records.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.networks_assign_guest_records.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d667eb483edeece6cbdd7f3eb496211e7687e39e0bd5e599c1a8717157f9c5a4
description: To increase the security of your Salesforce data, guest users are no longer automatically the owner of records they create. Instead, when a guest user creates a record, the record is assigned to a default active user in the org, who becomes the owner.
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Assign Records Created by Guest Users to a Default User in the Org

To increase the security of your Salesforce data, guest users are no longer automatically the owner of records they create. Instead, when a guest user creates a record, the record is assigned to a default active user in the org, who becomes the owner.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d19659e75">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e75 ">To assign a default owner to records created by guest users in an Experience
              Cloud site:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d19659e75 ">
              <ul>
                <li>Create and Set Up Experiences </li>

                <li>AND is a member of the site</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Select a default owner in your org.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-access-264-0-0-production-enus/3c59b37a-57e8-4637-ad04-eb8354e4bfbd/images/icon_note.png)

Note In orgs created in Summer ’20 and beyond, guest users can’t be assigned as owners of previously created records in the org. If you don’t select an owner for records created by guest users, the owner of the community is automatically selected as the owner.

1. From Setup, enter Digital Experiences in the Quick Find box, then select **All Sites**.
2. Click **Workspaces** for the community you'd like to access.
3. Click **Administration** | **Preferences**.
4. Select a default user in the record ownership lookup.
5. Click **Save**.

- **[Best Practices and Considerations for Using the Guest Record Default Owner](https://help.salesforce.com/s/articleView?id=platform.networks_guest_record_default_owner_best_practices.htm&release=264.0.0&type=5)**  
    Keep these best practices and considerations in mind when assigning a default owner to records created by guest users in Experience Cloud sites.