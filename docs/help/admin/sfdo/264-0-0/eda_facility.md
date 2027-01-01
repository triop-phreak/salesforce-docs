---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 2bc4da06e7fb6a98428cbc5d79c071c0c260db8f2087ecc005dd26fbdf2b72c7
title: Facility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_facility.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_facility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98d554f4919488c8a6f647268a5b74dfd19b1f41b12bc1a1e5219fe2a79700e4
description: Facility represents a school property asset.
products:
  - Education
release: "264"
---
# Facility

Facility represents a school property asset.

- **[Sample Uses for Facility](https://help.salesforce.com/s/articleView?id=sfdo.eda_facility.htm&release=264.0.0&type=5)**  
    The location of a class or other property asset can be helpful when scheduling classes or other school activities. A Facility can be a classroom, a lecture hall, a laboratory, or a campus building that doesn't directly host student activity (for example, maintenance or IT facilities). Facility records can also be used to define relationships between property assets.
- **[Configure Facility](https://help.salesforce.com/s/articleView?id=sfdo.eda_facility.htm&release=264.0.0&type=5)**  
    Set up the Facility object and keep it up to date.
- **[Create Facility Records](https://help.salesforce.com/s/articleView?id=sfdo.eda_facility.htm&release=264.0.0&type=5)**  
    Create Facility records for every location you want to track at your school. Typically, you create multiple records when you first start implementing Facility data.

## Sample Uses for Facility

The location of a class or other property asset can be helpful when scheduling classes or other school activities. A Facility can be a classroom, a lecture hall, a laboratory, or a campus building that doesn't directly host student activity (for example, maintenance or IT facilities). Facility records can also be used to define relationships between property assets.

For example, you could create a parent Facility record for the “Smith Science Building” with nested Facility records for the “East Wing” and “Lecture Hall 103.”

Facility can also help you relate Contacts to campus locations if you include the Contact lookup field on Facility. Let’s look at some possible uses for the Facility object.

- University—Relate a faculty member to an office or a student to a dorm room.
- K-12—Relate a faculty member to a specific classroom.
- Any educational institution—Relate a Course Offering to a classroom or lecture hall.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_tip.png)

Tip Consider these changes to use Facility in other ways.

- To identify a specific Contact as the point of contact for a Facility, add a lookup field on Facility to Contact.
- To track address information directly on the Facility object, add your own address fields to the Facility object.
- Customize the Display Name unmanaged formula field to match the naming format used by your school.

## Configure Facility

Set up the Facility object and keep it up to date.

### Initial Configuration Tasks

Add the Display Name formula field to the Facility page layout so you can see the full name of the Facility. Also include the field in any needed search layouts. Learn about updating page layouts in [Display a New Custom Object After a Product Release](https://help.salesforce.com/s/articleview?id=sfdo.eda_display_cust_obj_post_rel.htm).

If you installed EDA prior to version 1.73, follow the instructions in the table below to create the formula field before adding it to your page and search layouts.

### Keep Up with Facility Updates

Consider these updates, depending on which version of EDA you originally installed:

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5283e171">If Installed Before Version</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d5283e174">Configuration Task</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d5283e171 ">1.73</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d5283e174 ">Add the Facility field to the Course Offering page layout.</td>

              </tr>
              <tr class="">
                <td data-label="If Installed Before Version" class="slds-cell-wrap" style="vertical-align:top;" headers="d5283e171 ">&nbsp;</td>

                <td data-label="Configuration Task" class="slds-cell-wrap" style="vertical-align:top;" headers="d5283e174 ">
                  <p>Create the Display Name formula field:</p>
                  <ul>
                    <li>Create a formula field on the Facility object. For information about creating
                      formula fields, see <a href="https://help.salesforce.com/articleview?id=customize_formulas.htm&amp;type=5" target="_blank">Build a Formula Field</a> in Salesforce help.</li>

                    <li>
                      <p>Paste the following code into the formula section:</p>
                      <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-java">IF(
    NOT(ISBLANK(hed__Parent_Facility__c)), 
    hed__Parent_Facility__r.Name + ' - ' + Name,
    IF(
        NOT(ISBLANK(hed__Account__c)), 
        hed__Account__r.Name + ' - ' + Name,
        Name
    )
)</code></pre>
                    </li>

                    <li> Add the field to the Facility Layout and any needed search layouts.</li>

                  </ul>
                  <p style="margin-bottom:0;">For more information, see <a href="https://help.salesforce.com/s/articleview?id=sfdo.eda_display_cust_obj_post_rel.htm" target="_blank">Display a New Custom Object After a Product Release</a>
                  </p>
                </td>

              </tr>
            </tbody>
          </table>

## Create Facility Records

Create Facility records for every location you want to track at your school. Typically, you create multiple records when you first start implementing Facility data.

1. Go to the Facilities tab and click **New**. If you don't see the tab, from the App Launcher, find and select **Facilities**, and click **New**.
2. Enter a Facility Name, relate it to the Account that represents the organization that is responsible for the Facility, and specify other information like the capacity and whether it's part of a larger (parent) facility.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/images/icon_tip.png)
    
    Tip Once the record is saved, the Display Name formula field shows the full Facility name. For example:
    
    - Facility Name is "Room 201"
    - Parent Facility is "Thurgood Marshall Building"
    - Display Name is "Thurgood Marshall Building - Room 201"
    
    If no value is defined for Parent Facility, the value for Account is used. If neither Parent Facility nor Account is defined, the values for Facility Name and Display Name are the same.
    
    See [Configure Facility](https://help.salesforce.com/s/articleView?id=sfdo.eda_facility.htm&release=264.0.0&type=5 "Set up the Facility object and keep it up to date.") for more information on adding Display Name to the page layout.
3. Click **Save & New**, and continue creating additional Facility records as needed.