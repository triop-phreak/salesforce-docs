---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7bda7a8fd90ba33c814b0b31268af0fff447df811f9e6d78b07172e8d5fea022
title: Create a Care Program and Add Related Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_programs_create_program.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_programs_create_program.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 89076dfac804bb7e7c7a528ec4a58d60ecb7f4fae1ace5fa2ab1572884702794
description: To create a care program, define the program and the relationships and activities within it. Also create a care program product and care program provider and other records as needed.
products:
  - Life Sciences
release: "264"
---
# Create a Care Program and Add Related Records

To create a care program, define the program and the relationships and activities within it. Also create a care program product and care program provider and other records as needed.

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

Make sure you create records for the Product and the Provider objects. Associate these records with the Care Program Product and Care Program Provider, respectively.

1. Create a care program.
    1. From the App Launcher, find and select **Care Programs**.
    2. Click **New**, and enter the name of the care program. For example, create a care program called Diabetes Control for patients who have high blood sugar.
    3. Select the parent program the care program is part of, if any.
    4. If you create a care program for advanced therapies, in Category, select **Advanced Therapy**.
        
        ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
        
        Note Make sure you add the Category field to the Care Program Page Layout
    5. Enter the start date and end date for the care program.
    6. Add a description for the care program.
    7. Select the status of the care program.
    8. Save your changes.
2. Create a care program product.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-life_sciences-264-0-0-production-enus/ae062ca7-cd54-459f-85a1-fef418d2a12a/images/icon_note.png)
    
    Note Unless you specify a product in the Product field, you can't choose a product when you enroll a patient to the care program using the Care Program Enrollment Flow.
    
    1. From the App Launcher, find and select **Care Program Products**.
    2. Click **New**, and enter the name of the care program product.
    3. In Care Program, select the care program record the product is for. For example, select the care program you created in the previous step, that is, Diabetes Control.
    4. Select a product.
    5. Select the status of the care program product.
    6. Save your changes.
3. Create a care program provider.
    1. From the App Launcher, find and select **Care Program Provider**.
    2. Click **New**, and enter the provider’s name.
    3. Select the account that provides the product to the enrollee.
    4. Select the care program product you created in the previous step.
    5. Select the status of the care program provider.
    6. Save your changes.
4. Optionally, configure the following records based on how your company uses care programs.
    
    - Care Program Eligibility Rules: Define the eligibility criteria for participation in a care program. Use the Care Program Eligibility Rules object to associate a care program with an enrollment eligibility criteria record.
    - Care Program Enrollee: Create records for participants enrolled in a care program. Indicate whether the patient was at a long-term healthcare facility during enrollment, add the Lead Id representing the patient, and specify the opt-out date and reason.
    - Care Program Enrollee Product: Create records that associate care program enrollees with care program products, care program providers, or both.
    - Care Program Enrollment Card: Create a care program membership card that includes the enrollee’s name and a membership card number or enrollment number.
    - Care Program Team Member: Create records for people who deliver services under a program, such as a program manager or care coordinator.