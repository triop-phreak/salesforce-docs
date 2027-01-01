---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5029e46ed5754525797ae46737805dab80798c25acd275152101d164a530d8e1
title: Facility
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/k12_facility.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.k12_facility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 2e0e291e5c07d5995e67f08ce704cdbfb959ee3a968ee3c76235542939c4c109
description: Facility represents a school property asset.
products:
  - Education
release: "264"
---
# Facility

Facility represents a school property asset.

- **[Sample Uses for Facility](https://help.salesforce.com/s/articleView?id=sfdo.k12_facility.htm&release=264.0.0&type=5)**  
    The location of a class or other property asset can be helpful when scheduling classes or other school activities. A Facility can be a classroom, a lecture hall, a laboratory, or a campus building that doesn't directly host student activity (for example, maintenance or IT facilities). Facility records can also be used to define relationships between property assets.
- **[Configure Facility](https://help.salesforce.com/s/articleView?id=sfdo.k12_facility.htm&release=264.0.0&type=5)**  
    Set up the Facility object and keep it up to date.
- **[Create Facility Records](https://help.salesforce.com/s/articleView?id=sfdo.k12_facility.htm&release=264.0.0&type=5)**  
    Create Facility records for every location you want to track at your school. Typically, you create multiple records when you first start implementing Facility data.

## Sample Uses for Facility

The location of a class or other property asset can be helpful when scheduling classes or other school activities. A Facility can be a classroom, a lecture hall, a laboratory, or a campus building that doesn't directly host student activity (for example, maintenance or IT facilities). Facility records can also be used to define relationships between property assets.

For example, you could create a parent Facility record for the “Smith Science Building” with nested Facility records for the “East Wing” and “Lecture Hall 103.”

Facility can also help you relate Contacts to campus locations if you include the Contact lookup field on Facility. Let’s look at some possible uses for the Facility object.

- University—Relate a faculty member to an office or a student to a dorm room.
- K-12—Relate a faculty member to a specific classroom.
- Any educational institution—Relate a Course Offering to a classroom or lecture hall.

![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/images/icon_tip.png)

Tip Consider these changes to use Facility in other ways.

- To identify a specific Contact as the point of contact for a Facility, add a lookup field on Facility to Contact.
- To track address information directly on the Facility object, add your own address fields to the Facility object.
- Customize the Display Name unmanaged formula field to match the naming format used by your school.

## Configure Facility

Set up the Facility object and keep it up to date.

### Initial Configuration Tasks

Add the Display Name formula field to the Facility page layout so you can see the full name of the Facility. Also include the field in any needed search layouts. Learn about updating page layouts in [Display a New Custom Object After a Product Release](https://help.salesforce.com/s/articleview?id=sfdo.eda_display_cust_obj_post_rel.htm).

## Create Facility Records

Create Facility records for every location you want to track at your school. Typically, you create multiple records when you first start implementing Facility data.

1. Go to the Facilities tab and click **New**. If you don't see the tab, from the App Launcher, find and select **Facilities**, and click **New**.
2. Enter a Facility Name, relate it to the Account that represents the organization that is responsible for the Facility, and specify other information like the capacity and whether it's part of a larger (parent) facility.
    
    ![Tip](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-k12_architecture_kit-264-0-0-production-enus/c0061919-e267-4a69-9872-0928111e94a7/images/icon_tip.png)
    
    Tip Once the record is saved, the Display Name formula field shows the full Facility name. For example:
    
    - Facility Name is "Room 201"
    - Parent Facility is "Thurgood Marshall Building"
    - Display Name is "Thurgood Marshall Building - Room 201"
    
    If no value is defined for Parent Facility, the value for Account is used. If neither Parent Facility nor Account is defined, the values for Facility Name and Display Name are the same.
    
    See [Configure Facility](https://help.salesforce.com/s/articleView?id=sfdo.k12_facility.htm&release=264.0.0&type=5 "Set up the Facility object and keep it up to date.") for more information on adding Display Name to the page layout.
3. Click **Save & New**, and continue creating additional Facility records as needed.