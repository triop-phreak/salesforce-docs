---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 937173ab87c5e43c0acd208e9845e8ddb199e90e8596ed5d1f7e0972b82727a5
title: Assign Cases to Partners
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/experience/264-0-0/networks_partners_cases_assign.md
canonical_url: https://help.salesforce.com/s/articleView?id=experience.networks_partners_cases_assign.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: af1469565ca6a49a42da8fce674fb5db9b682f0e774e5ba8591999bf8761c6d6
description: Assign cases to partner users so they can view, modify, and update case information.
products:
  - Experiences
release: "264"
---
# Assign Cases to Partners

Assign cases to partner users so they can view, modify, and update case information.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d30021e36">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d30021e36 ">To assign cases to partners:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d30021e36 ">
              <p>Edit on cases </p>
              <p>AND</p>
              <p style="margin-bottom:0;">Transfer Cases or
                Transfer Record</p>
            </td>

          </tr>
        </tbody>
      </table>

Before you assign cases to partners, ensure partners have permissions to read and update cases. You can only assign cases that you have access to.

1. On the case detail page, click **\[Change\]** next to the **Case Owner** field.
2. Select **Partner User** from the Owner drop-down list and enter the name of the partner user.
3. Optionally, select the **Send Notification Email** checkbox to send an email to the new owner.
4. Click **Save**.

The partner user can view and edit the case from their Experience Cloud site.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-experience-communities-264-0-0-production-enus/f05b5a32-e8bd-4665-9127-6fe7b81f0817/images/icon_note.png)

Note

- Case comments added by partner site users are public and visible to any user that can view the case.
- You can create case assignment and escalation rules that automatically assign cases to partner users based on criteria that you define.