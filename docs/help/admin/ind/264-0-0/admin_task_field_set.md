---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 86995bb393a885c637d13f6f2768223733d894f142248ac5158092e79219cbb0
title: Customize the Task List View in the Console and Experience Cloud Site
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_task_field_set.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_task_field_set.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 991b0beb3fbdce3c21d95a57920adb1e8c39f77be9ace8ad842cc467d81b222e
description: Use field sets to customize the task columns that appear in the Health Cloud console list view and the fields that display in patient or member sites.
products:
  - Health
release: "264"
---
# Customize the Task List View in the Console and Experience Cloud Site

Use field sets to customize the task columns that appear in the Health Cloud console list view and the fields that display in patient or member sites.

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
      </table>

A field set is a grouping of fields you create and then add to an object. Health Cloud delivers two field sets that control what information appears in the task lists. The HcCarePlanTaskFields field set controls which fields appear on tasks listed in the patient or member site. The HC Task List field set controls the columns in the list view in the Care Plan tab of the console. Since these field sets are part of the Health Cloud managed package, you have limited editing options. You can change the order of fields in the field set or remove fields. To add fields, you must create a different field set and use it in place of the delivered field set.

1. From the object management settings for Tasks, go to **Field Sets**.
2. Select **New**.
3. Enter a **Field Set Label**. This label is the name presented to subscribers who install the field through a managed package.
4. The **Field Set Name** is autopopulated. Keep it as is.
5. In the **Where is this used?** area, provide a brief description of which pages use the field set, and for what purpose. This information helps a subscriber understand where and how an installed field set is being used, so that they can use their own fields.
6. Save your work.
7. Add fields by dragging them from the object palette into the Available for the Field Set or the In the Field Set container. The fields in the In the Field Set container are visible by default; the vertical order indicates the order of how the fields render on pages.
    
    In the field set, you can span to fields that reference multiple objects. When you span a field into a field set that references multiple objects, you can only span to the Name object.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note The Experience Cloud Task List displays a maximum of five fields, regardless of how many you add to the field set.
8. Remove a field by dragging the element back to the object palette, or click the ![Remove icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/remove.png) icon next to the element.
9. Mark a field required by double-clicking the element or clicking its wrench icon (![Wrench icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/wrench.gif)) and selecting the Required checkbox.
10. Save your work.

When you're finished creating the new field set to use in place of either the HcCarePlanTaskFields or HC Task List field set, update the configuration settings for Task field sets in Health Cloud Settings.