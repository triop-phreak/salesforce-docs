---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9a579458f467c5ce1ba2a2dc9349d5741257e58d930fe4bb5efa1d6cc631bc96
title: Add Social Determinants to an Existing Care Plan
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_integrated_care_management_add_social_determinants.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_integrated_care_management_add_social_determinants.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 253fbf0a2ce6dafe21205d0e5ba4560fb381f44a93c3762ca6a3b8b6f10d8bd5
description: You can add more social determinants to an existing care plan from the care plan interface on the patient account, case, or clinical service request record page.
products:
  - Health
release: "264"
---
# Add Social Determinants to an Existing Care Plan

You can add more social determinants to an existing care plan from the care plan interface on the patient account, case, or clinical service request record page.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
                Cloud</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d25826e66">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" rowspan="2" style="vertical-align:top;" headers="d25826e66 ">To add a social determinant</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25826e66 ">Create and Edit permissions on Care Barrier</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d25826e66 ">Read and View All Records permissions on Care Plan, Care Barrier Type, and
              Problem Definition</td>

          </tr>
        </tbody>
      </table>

1. Navigate to the patient account, case, or clinical service request record page and go to the care plan interface.
    
    If you can’t find the care plan interface, talk to your Salesforce admin for help.
2. In the Actions menu of the appropriate care plan, click **Add Social Determinant**.
3. Enter a name and description.
4. If the social determinant you’re adding already has a problem definition in the PGI library, select that problem definition.
5. Select a Care Barrier Type.
6. Set a status.
7. Click **Add**.

Now that you’ve added a social determinant, consider adding a goal or intervention to it.