---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 381894c312f3f64896d5f0dcf616e024be396e4bf13501e14076730cf04e2ade
title: Set Up Appointment Categories in Education Cloud
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_set_up_appointment_categories_in_education_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_appointment_categories_in_education_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bc90f91da60157770f36bad52dc914a9537ebd24bd0896551d34de984beeea30
description: If you're migrating from Student Success Hub, to use appointments with Education Cloud, create appointment categories.
products:
  - Education
release: "264"
---
# Set Up Appointment Categories in Education Cloud

If you're migrating from Student Success Hub, to use appointments with Education Cloud, create appointment categories.

1. From Setup, click **Developer Console**.
2. Click **Debug**, and then click **Open Execute Anonymous Window**.
3. Enter and run this code for the drop-in appointment category:
    
    ```
    AppointmentCategory newCategory1 = new AppointmentCategory();
    newCategory1.Name = 'Drop In';
    newCategory1.IsScheduled = false;
    newCategory1.IsDropIn = true;
    insert newCategory1;
    ```
4. Enter and run this code for the scheduled appointment category:
    
    ```
    AppointmentCategory newCategory2 = new AppointmentCategory();
    newCategory2.Name = 'Scheduled';
    newCategory2.IsScheduled = true;
    newCategory2.IsDropIn = false;
    insert newCategory2;
    ```