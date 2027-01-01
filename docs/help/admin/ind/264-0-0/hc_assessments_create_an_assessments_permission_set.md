---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: eb196e83830c1a937af1da4a9b9ab3b6dfc68a06bf710f9c0dbc5b19dce4edb1
title: Give Users Access to Assessments
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_assessments_create_an_assessments_permission_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_assessments_create_an_assessments_permission_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 3188adacd922253f5a2a69ba807e79f927401c55443c9aeb5090431ab19e1f98
description: Create a permission set that enables users to view and complete an assessment.
products:
  - Health
release: "264"
---
# Give Users Access to Assessments

Create a permission set that enables users to view and complete an assessment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
                or Life Sciences Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d153564e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153564e66 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153564e66 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d153564e66 ">To assign permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d153564e66 ">Assign Permission Sets</td>

          </tr>
        </tbody>
      </table>

1. From Setup, enter Permission Sets in the Quick Find box, then select **Permission sets**.
2. Click **Assessment Envelope**.
3. Click **Manage Assignments**.
4. Click **Add Assignment**.
5. Select the users who must use Assessments.
6. Click **Next**.
7. Click **Assign**.
8. Click **Done**.

Verify that other required permission sets are assigned to your care coordinator users.

- OmniStudio User
- Health Cloud Permission Set License
- Health Cloud Standard
- Health Cloud Foundation

#### See Also

- [_Salesforce Help_: Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US)