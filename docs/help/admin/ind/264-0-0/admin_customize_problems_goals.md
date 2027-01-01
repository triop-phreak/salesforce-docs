---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9448481c9b4ee1921320270fe3a177cc207f7b8cc03eb288193c22c17332d55
title: Customize Problems and Goals
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_customize_problems_goals.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_customize_problems_goals.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73bedaa8581582b55943da3a273ea6bde182a29345f9d95205fe1d01902439a4
description: You can customize problems and goals in Lightning Experience by editing the corresponding page layouts. In Salesforce Classic, use field sets to change the delivered pages. With field sets, you can add custom fields or change the order of existing fields on the pages used to create problems and goals.
products:
  - Health
release: "264"
---
# Customize Problems and Goals

You can customize problems and goals in Lightning Experience by editing the corresponding page layouts. In Salesforce Classic, use field sets to change the delivered pages. With field sets, you can add custom fields or change the order of existing fields on the pages used to create problems and goals.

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

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)

Note The delivered problem and goal pages use a packaged field set, which lets you choose the fields and the order of appearance on these pages. The delivered pages aren’t available for edit through the page layout editor.

Customize the fields that show up on the pages care coordinators use to create problems and goals for the care plan. Problems and Goals are both custom objects, and you can add custom groupings of fields by using Salesforce field sets. A field set is a grouping of fields you create and then add to an object.

After you create the field sets, you add them to the default field set for that object in the Custom Labels page. For example, to add fields to the Problems page, you modify the default field set for Problems.

1. From Setup, open the Object Manager, and click the custom object whose actions you want to manage, and then go to Field Sets.
2. Click **New**.
3. Enter a **Field Set Label**.
4. Optionally, enter a name for your field set.
5. In the **Where is this used?** area, provide a brief description of which pages use the field set, and for what purpose. This information helps a subscriber understand where and how an installed field set is being used, so that they can populate it with their own fields.
6. Save your changes.
7. To add fields to the field set, drag the fields from the object palette and drop them into the Available for the Field Set or the In the Field Set container. The fields in the In the Field Set container are visible by default.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note In the field set, you can span to fields that reference multiple objects. When you span a field into a field set that references multiple objects, the only field you can span into is the Name object.
    
    You can drag a field from one container to the other. The vertical order of the In the Field Set list indicates the order in which the fields render on pages.
8. To remove a field from the field set, drag the element back to the object palette, or click the ![Remove icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/remove.png) icon next to the element.
9. To make a field required, double-click the element or click the wrench icon (![Wrench icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/wrench.gif)) next to it and select the Required checkbox.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note ![Missing Value in Field icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/required.gif)―Indicates that the field is required and must have a value to save the record.
10. Save your work.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/images/icon_note.png)
    
    Note If you choose to add custom values in the Category picklist of Care Plan Problem, you need to replicate those values in the Category picklist in Care Plan Template Problem as well. If the value sets of these two picklists aren’t in sync, you get an error when you create a care plan problem using a template with a custom category value.