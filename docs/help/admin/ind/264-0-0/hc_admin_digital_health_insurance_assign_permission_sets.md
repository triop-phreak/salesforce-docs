---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d0fa9109b7302fad988a42ee6a7c56d87b60731f4603a0ce59051c34abf31743
title: Create a Custom Permission Set for Internal and Partner User
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_digital_health_insurance_assign_permission_sets.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_digital_health_insurance_assign_permission_sets.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 54b43b9d810c321fcae169b3c2dd44c01339c57b68b3e763f86d39abb870d99d
description: Create one permission set for the internal user and one for the partner user. Each permission set uses a different license and the same system permissions.
products:
  - Health
release: "264"
---
# Create a Custom Permission Set for Internal and Partner User

Create one permission set for the internal user and one for the partner user. Each permission set uses a different license and the same system permissions.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and
                <strong>Unlimited</strong> Editions with Health Cloud, Digital Insurance, and Agentforce for Health
                Cloud add-on licenses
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d88646e64">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d88646e64 ">To assign permissions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d88646e64 ">Manage Profiles and Permission Sets </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Permission Sets, and then select **Permission Sets**.
2. Click **New**.
3. Enter a label for the internal user permission set.
    
    For example, Group Benefit User.
4. For License, select **FSC Insurance**.
5. Save your changes.
6. Click **System Permissions**, and then click **Edit**.
7. Select **Insurance Group Benefits User** and **Access Insurance Objects**.
8. Save your changes.
9. Click **New** to create the partner permission set.
10. For Label, enter Partner Group Benefit User.
11. For License, select **Partner Community**.
    
    A permission set can have only one license. Assign Partner Group Benefit User after you create the partner user.
12. Save your changes.
13. Click **System Permissions**, and then click **Edit**.
14. Select **Insurance Group Benefits User** and **Access Insurance Objects**.
15. Save your changes.
16. From Setup, in the Quick Find box, enter Users, and then select **Users**.
17. Select the internal user.
18. In Permission Set Assignments, click **Edit Assignments**.
19. Assign only the FSC Insurance permission set that you created to the internal user.
20. Save your changes.