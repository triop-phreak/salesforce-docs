---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 72582cba3b1e999b2a65ea6344cf128dbe34c1a6cc095f7be6d81727474c4ea5
title: Prepare to Use Service Resource Preferences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/xcloud/264-0-0/shifts_prepare_service_resource_pref.md
canonical_url: https://help.salesforce.com/s/articleView?id=xcloud.shifts_prepare_service_resource_pref.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 4182a3e405aa2b39e5bd0bf15218cd4ded6a2f66629a35e347f7e64f377a4521
description: After you set up service resource preferences, workers can specify the days and times that they want to work. When planners then assign workers to shifts, the scheduling tools take each worker's preference into account.
products:
  - Salesforce Platform
  - Cross Cloud
release: "264"
---
# Prepare to Use Service Resource Preferences

After you set up service resource preferences, workers can specify the days and times that they want to work. When planners then assign workers to shifts, the scheduling tools take each worker's preference into account.

- Assign permission sets.
    
    If you haven't done so already, add the Shift Scheduling Agent or Workforce Management Worker permission set to users who want to create service resource preferences.
- Create service resources.
    
    If you haven't done so already, create a service resource for each worker who submits a service resource preference.
- Add the Preferences related list to the Service Resource object.
- Give planners permission to view service resource preferences.
    
    In the user profile for the user who creates and assigns shifts, set standard object permissions for the Service Resource Preferences object to View All Records. This permission allows the person assigning shifts to see each worker's preference match percentage in the Get Candidates interface. It's not possible to edit standard object permissions on a standard user profile, so this user must have a custom profile.
- Let workers access their own service resource records.
    
    Create an Apex trigger that allows each worker to view their own service resource record. This step lets the worker access the Preferences related list where they can submit a preference.
- Set up a scheduling objective that considers workers' preferences.
    
    Create a scheduling objective of type Maximized Preferences. When workers define their preferred operating hours and create a service resource preference, the scheduling tools consider these preferences. Get Candidates shows which workers are the best matches for a shift, and Batch Assign and Mass Shift Update assign the worker that's the best match.