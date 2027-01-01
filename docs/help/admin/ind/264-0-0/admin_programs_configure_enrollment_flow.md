---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d8cd062967ef0b5747c7a8397b605cb10c789b6fc2149873ecee4baaae1aad3
title: Configure the Program Enrollment Flow
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_programs_configure_enrollment_flow.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_programs_configure_enrollment_flow.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6a0da0ee9046fc7f9d9612c69ffef0767e1ff385af05816d133e2e9cbbb490a2
description: Use Flow Builder to automate your care program enrollment process. The enrollment flow helps your users select a program, add related products and providers, and capture the participant’s consent.
products:
  - Life Sciences
release: "264"
---
# Configure the Program Enrollment Flow

Use Flow Builder to automate your care program enrollment process. The enrollment flow helps your users select a program, add related products and providers, and capture the participant’s consent.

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
      </table>

If your enrollment process requires that consent happen apart from enrollment, remove the Enrollment Consent Forms component from the Program Enrollment flow. Create a separate flow that uses the enrollee record and then add the Consent Form List View component to the flow.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)

Note The Enrollment Consent Forms component is supported only when it's used with the ProgramManagement object. The Microsoft Edge browser isn’t supported for electronic signature capture during consent. Patient enrollment and the review and acceptance of consent documents not requiring a signature are supported in Microsoft Edge.

1. From Setup, enter Flows in the Quick Find box, select **Flows**, and then click **New Flow**.
2. In New Flow screen, select **All + Template**.
3. Select the Program Enrollment flow type, and click **Next**.
4. The elements for a basic enrollment and consent flow appear in the builder.
    
    Drag any additional elements you want to use onto the canvas.
5. Select each of the flow elements and configure the screen properties.
6. Save your flow.
7. Add the Enroll in Program quick action to a record page.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note If you work in a Health Cloud org that was created before Winter ’20, add the Enroll in Program quick action to the Person Account or Account page layout. Newer orgs that use the delivered flow and page layout without making any changes don’t require this step.
    
    1. From the object management settings for Person Account, go to Page Layouts and select **Person Account Layout**.
    2. If the buttons in the Salesforce Mobile and Lightning Experience Actions section aren’t visible, click **override the predefined actions**.
    3. Click **Mobile & Lightning Actions**.
    4. Drag the Enroll in Program action into the Salesforce Mobile and Lightning Experience Actions section.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Under **Quick Actions**, there’s an Enroll in Program action, but it isn’t supported in the Lightning app. Make sure to use the Enroll in Program action found in the **Mobile & Lightning Actions** section.
    5. Save your changes.