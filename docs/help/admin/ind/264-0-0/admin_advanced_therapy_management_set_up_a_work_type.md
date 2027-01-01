---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 9c0c7a25c85cef93b01bdbb3afd3244a86cbfaebd02d900c91612f4e4a8c1a70
title: Set Up a Work Type for Advanced Therapy Management
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_advanced_therapy_management_set_up_a_work_type.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_advanced_therapy_management_set_up_a_work_type.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 301ec977fc7589d5f706d91cf009531543c15689545e7dd336807f491ef0eb94
description: A work type represents a template for a pending task and collects information about operating hours, estimated duration, and unit of duration. In Advanced Therapy Management, a work type represents treatment steps such as apheresis or infusion. Relate a work type to a work procedure by creating a work procedure step record.
products:
  - Life Sciences
release: "264"
---
# Set Up a Work Type for Advanced Therapy Management

A work type represents a template for a pending task and collects information about operating hours, estimated duration, and unit of duration. In Advanced Therapy Management, a work type represents treatment steps such as apheresis or infusion. Relate a work type to a work procedure by creating a work procedure step record.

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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d204729e58">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d204729e58 ">To create work type records:</td>
            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d204729e58 ">Create, Read, Edit, Delete on Work Type</td>
          </tr>
        </tbody>
      </table>

For more granular lead times, you can model transportation logistics as a work type with its own lead time and add it as a work procedure step in a procedure. When coordinators book appointment slots for a work procedure, they can book transportation logistic slots with varying site pickup times.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note You can schedule a maximum of 10 work types in a work procedure.

1. From the App Launcher, find and select **Work Type**.
2. Click **New**.
3. Add the name of the work type. For example, Apheresis CGT.
4. Add a description.
5. Select the operating hours during which a work type is operational.
6. Add the duration of the work type, and the unit in which the duration is measured. For example, if apheresis takes place over four hours, the Estimated Duration is 4, and the Duration Type is Hours.
    
    ![A work type record with work type name, operating hours, estimated duration and duration type.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/life_sciences/images/admin_advanced_therapy_management_work_type.png)
7. Save your changes.