---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ad963fff8fc89d0675d76d3b62ff71b1c1d14a8e2f8bed2ccac9b81b2f5a5d38
title: Give Users Access to Benefits Verification
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_benefit_verification_requirements.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_benefit_verification_requirements.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4bbb67c3c919eadb4f5e40719fa04f261de241fe00aff8ecb685d4d24f1b63a9
description: Assign the permissions your users need to use Benefits Verification in Health Cloud.
products:
  - Health
release: "264"
---
# Give Users Access to Benefits Verification

Assign the permissions your users need to use Benefits Verification in Health Cloud.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d134636e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d134636e66 ">To create permission sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d134636e66 ">Manage Profiles and Permission Sets</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d134636e66 ">To edit object permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d134636e66 ">View Setup and Configuration</td>

          </tr>
        </tbody>
      </table>

1. From Setup, search for and select **Permission Sets**, then click **New** to create a permission set.
2. Enter a label and API name, select a license such as **Health Cloud Platform**, and then save your work.
3. Go to **Object Settings** to set the required permissions for each object in the table. Select each object, click **Edit**, set the permissions, and then save your work.
    
     
    | Object | Permissions |
    | --- | --- |
    | Care Benefit Verify Requests | Read, Create, Edit |
    | Coverage Benefits | Read, Create, Edit |
    | Coverage Benefit Items | Read, Create, Edit |
    | Coverage Benefit Item Limits | Read, Create, Edit |
4. To assign the permission set to users, go to the **Permission Set Overview** and click **Manage Assignments**. Click **Add Assignments** and select the users you want to assign.
5. Verify the users who verify benefits also have the Health Cloud Foundation (for Health Cloud) or the Health Cloud Starter (for Life Sciences Cloud) permission set. If they don't, assign the appropriate permission set to them.

#### See Also

- [Manage Permission Set Assignments](https://help.salesforce.com/s/articleView?id=platform.perm_sets_manage_assignments.htm&type=5&language=en_US)