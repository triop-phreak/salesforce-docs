---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9b7d18e412233bb6a1d6072b498d7d026e668d8eb28ddf2d8ac67f76f8fb5fbe
title: Set Hierarchy Status to Draft
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_update_status.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_update_status.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 640ad87ed364b9d96f5428d6cc49860a02e36a5b835aefa8e0d40cea9851b146
description: To prevent your users from viewing incomplete or work-in-progress hierarchies, as a hierarchy admin, you can set the hierarchy's status to Draft.
products:
  - Financial Services
release: "264"
---
# Set Hierarchy Status to Draft

To prevent your users from viewing incomplete or work-in-progress hierarchies, as a hierarchy admin, you can set the hierarchy's status to Draft.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Unlimited</strong> and <strong>Agentforce</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d110260e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d110260e68 ">To set the hierarchy's status to Draft:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d110260e68 ">
              <p style="margin-bottom:0;">Flexible Hierarchy Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

If a hierarchy's status is set to Draft:

- Users can't access or view the structure.
- The hierarchy remains in the draft state until it’s validated.

When you create hierarchies by using the API, the status defaults to Draft. However, if your hierarchy managers use the hierarchy builder to create a hierarchy, you can manually set the status to Draft by using the quick action.

1. From the App Launcher, find and select **Flexible Hierarchies**.
2. Click and open a flexible hierarchy record page.
3. From the quick action menu, select **Mark as Draft**.

[Review various hierarchy statuses](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_statuses.htm&language=en_US), their impact, trigger conditions, and transition criteria.