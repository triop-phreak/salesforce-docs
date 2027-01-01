---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7c756ea3ae54ace973c85f5db3cc049a45c12bbce6ea4ee8c464937d9296b5a0
title: Add or Remove Required Custom Permissions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/custom_perms_required_perms.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.custom_perms_required_perms.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 322a800c1b35cd8222c93e33b51b926060d1a335698d9eacf88fc08039fc2a5d
description: A required custom permission is a custom permission that must be enabled when the parent custom permission is enabled. For example, you could have a custom permission “Approve Time-Off Requests” and specify that it requires the custom permission “Submit Time-Off Requests.”
products:
  - Security
  - Salesforce Platform
release: "264"
---
# Add or Remove Required Custom Permissions

A required custom permission is a custom permission that must be enabled when the parent custom permission is enabled. For example, you could have a custom permission “Approve Time-Off Requests” and specify that it requires the custom permission “Submit Time-Off Requests.”

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and
              Lightning Experience</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions
              </p>
              <p style="margin-bottom:0;">In Group and
                Professional Edition organizations, you can’t create or edit custom permissions, but you
                can install them as part of a managed package.</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49618e81">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49618e81 ">To add or remove required custom permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49618e81 ">Manage Custom Permissions</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Custom Permissions in the Quick Find box, then select **Custom Permissions**.
2. Create or select an existing custom permission.
3. In the Required Custom Permissions related list, click **Edit**.
4. Select the custom permissions that you want to add from the Available Custom Permissions list. Then click **Add**, or select the custom permissions that you want to remove from the Required Custom Permissions list, and click **Remove**.
5. Click **Save**.

#### See Also

- [Custom Permissions](https://help.salesforce.com/s/articleView?id=platform.custom_perms_overview.htm&release=264.0.0&type=5 "Use custom permissions to give users access to custom processes or apps.")
- [Create Custom Permissions](https://help.salesforce.com/s/articleView?id=platform.custom_perms_create.htm&release=264.0.0&type=5 "Create custom permissions to give users access to custom processes or apps.")