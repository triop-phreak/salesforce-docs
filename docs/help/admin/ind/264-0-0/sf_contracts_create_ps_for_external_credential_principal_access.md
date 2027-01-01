---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4204c323fe21efe71d9192821569560487e0120f22c3da1bdfd0ba04e06e2f61
title: Create a Permission Set for External Credential Principal Access
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_create_ps_for_external_credential_principal_access.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_create_ps_for_external_credential_principal_access.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 72b64faca6fe9daf90a1ad1c817e0911cf5c02e7f040e99f0b4faa738f0cd91f
description: Create a permission set for the external credential principal access and assign the permission set to the autoproc user and the admin users responsible for initiating the contract extraction.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Create a Permission Set for External Credential Principal Access

Create a permission set for the external credential principal access and assign the permission set to the autoproc user and the admin users responsible for initiating the contract extraction.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70909e82">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d70909e85">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d70909e82 ">To enable Einstein and Contracts AI settings </td>

            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d70909e85 ">
              <p>Contracts AI Clause Designer</p>
              <p>AND</p>
              <p>Prompt Template Manager</p>
              <p>AND</p>
              <p>NLP Service</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Scoring Framework Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Click **New**.
3. Enter your permission set name.
4. Save your changes.
5. Click **External Credential Principal Access**.
6. Click **Edit**.
7. Move the external credential principal from the **Available** to the **Enabled** column.
8. Save your changes.
9. Assign the new permission set to the autoproc user.
    1. Open the permission set you created, and then copy the Id of the permission set from the URL.
        
        It’s the alphanumeric string starting with OPS.
    2. Open the Developer Console.
    3. To open the Enter Apex Code window, click **Debug** | **Open Execute Anonymous Window**.
    4. Paste the code and add the OPS string of the permission set ID.
        
        ```
        insert new PermissionSetAssignment(
            AssigneeId = [SELECT Id FROM User WHERE alias = 'autoproc'].Id,
            PermissionSetId = '<OPS string>'
        );
        ```
    5. Click **Execute**.
        
        The autoproc user is assigned the permission set that you created.
10. Assign the new permission set to the users who perform contract extraction.
    1. From Setup, in the Quick Find box, enter Permission Sets, and then click **Permission Sets**.
    2. Select the permission set you created.
    3. Click **Manage Assignments** and then **Add Assignments**.
    4. Select the checkboxes next to the names of the users you want to assign the permission set, and then click **Next**.
    5. Click **Assign**.

**See Also**

[Create Permission Sets](https://help.salesforce.com/s/articleView?id=platform.perm_sets_create.htm&type=5&language=en_US)