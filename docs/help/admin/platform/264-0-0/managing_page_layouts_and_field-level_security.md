---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: fefc416f2e5fcd470ed222bc2cc3c6de84bccfc61f2bb604cc0867146f932624
title: Set Page Layouts and Field-Level Security
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/managing_page_layouts_and_field-level_security.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.managing_page_layouts_and_field-level_security.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5dc227f7746bead6f19eb0b29491f6d1ca171fd2715fb888591375db63c1b6c9
description: Use field-level security as the means to restrict users’ access to fields; then use page layouts primarily to organize detail and edit pages within tabs. This reduces the number of page layouts for you to maintain. For example, if a field is required in the page layout and read-only in the field-level security settings, the field-level security overrides the page layout and the field is read-only for the user.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Set Page Layouts and Field-Level Security

Use field-level security as the means to restrict users’ access to fields; then use page layouts primarily to organize detail and edit pages within tabs. This reduces the number of page layouts for you to maintain. For example, if a field is required in the page layout and read-only in the field-level security settings, the field-level security overrides the page layout and the field is read-only for the user.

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
              <p>Page layouts and search layouts available in: <strong>All</strong> Editions </p>
              <p style="margin-bottom:0;">Field-level
                security available in: <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>,
                <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d170304e80">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d170304e80 ">To view field accessibility:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d170304e80 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. Create custom fields.
2. Create any custom buttons or links.
3. If you’re in a Personal, Contact Manager, or Group Edition org, skip to step 8.
4. Create any custom profiles.
5. Create record types for different business scenarios.
6. Assign which record types are available to users with different profiles.
7. Set the field-level security for each profile to restrict users’ access to specific fields.
8. Define page layouts to organize your pages.
9. Set the related objects and the mini page layouts that display in the console.
10. Assign page layouts to users based on profiles and record types.
    
    This step isn’t applicable for Personal, Contact Manager, and Group Editions. In Personal, Contact Manager, and Group Edition orgs, all users automatically use the same page layout for each object.
11. To verify that all field access settings are correct, check the field accessibility grid.
    
    This step isn’t applicable for Personal, Contact Manager, and Group Editions.
12. Define search layouts. All users use the same search layouts.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_tip.png)

Tip Click **Preview** while editing a page layout to see how the page looks for users with different profiles. This preview includes any extra security that is set in field-level security.

#### See Also

- [Field-Level Security](https://help.salesforce.com/s/articleView?id=platform.users_profiles_field_perms.htm&type=5&language=en_US)