---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d7dfb324313ae8ac8fab48da4c01964e72d6c8d49a6c6316427b126a75a37eae
title: Create a Path
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sales/264-0-0/path_create.md
canonical_url: https://help.salesforce.com/s/articleView?id=sales.path_create.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d5b41e44eba5b3461c93fcbca0caf32090fb2bbecbb362d1e4708464cb2a5fce
description: Create one path for each available combination of object, picklist, and record type for supported objects. And help your teams celebrate their successes by tossing virtual confetti when reps reach designated path steps.
products:
  - Sales Cloud
release: "264"
---
# Create a Path

Create one path for each available combination of object, picklist, and record type for supported objects. And help your teams celebrate their successes by tossing virtual confetti when reps reach designated path steps.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Essentials</strong>, <strong>Group</strong>, <strong>Professional</strong>, <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d61351e82">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d61351e82 ">To create a path:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d61351e82 ">
              <p>Modify All Data</p>
              <p>OR</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

![An opportunity in the Qualification stage, on the first step of a path. The steps correspond to opportunity stages, and key fields (account name, amount, and so on) are shown. The Guidance for Success section shows questions to ask a new customer.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/path/path_parts.png)

Steps for each path (1) are based on picklist values that you select when you create the path. At each step, show up to five key fields to help users focus on the most important information (2). And help users succeed with guidance, such as tips, links, and company policy information (3).

![Screen full of confetti on an opportunity where the rep just reached the Closed Won stage](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/sales_core/images/path/path_celebration.png)

Help users celebrate their successes by tossing virtual confetti when reps reach path steps such as Closed Won.

1. From Setup, in the Quick Find box, enter Path Settings and select it.
2. Select **New Path**.
3. In step 1 of creating a path, enter basic information about the path: a unique path name, the object to base the path on, the record type, and the picklist to base the path on.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sales-sales_core-264-0-0-production-enus/a50f7a8d-b223-403e-acfd-ae15e38cbd78/images/icon_note.png)
    
    Note
    
    Paths are supported for many standard picklists and for custom picklists.
    
    If paths exist for all available record types for the object, create another record type, and then return to Path Settings to create a path.
4. Click **Next**.
5. In step 2 of creating a path, select key fields for each step on the path and enter success guidance.
    1. For each step on the path, select up to five key fields.
    2. For each step on the path, enter up to 1,000 characters of guidance.
6. Click **Next**.
7. In step 3 of creating a path, activate the path and enable confetti celebration animations.
    1. Decide whether to activate the path immediately. To activate the path later, return to Path Settings.
    2. Select picklist values and a frequency for triggering the celebration animation.
        
        For frequency, if average users reach celebration values more often, set celebrations to occur less often. For example, let’s say you have a Renewal Business path where reps can close a lot of opportunities every day. Trigger the animation on random closed opportunities by selecting **Rarely** or **Sometimes**. But, for a New Business path where opportunities are hard won, select a frequency of **Always**.
8. Click **Finish**.

For most objects, the order of path steps is based on the order of the values in the picklist that the path is based on. The last step represents a closed stage or status. For example, in the last step of an opportunity path based on the Stage field, by default, users select Closed Won or Closed Lost.

On some objects and fields, you can customize the field value represented by the last step of the path.

#### See Also

- [Finalize the Path](https://help.salesforce.com/s/articleView?id=sales.path_final_status.htm&release=264.0.0&type=5 "Choose the final path step, following the order of the picklist values that the path is based on. Then, add the path to the related record pages.")