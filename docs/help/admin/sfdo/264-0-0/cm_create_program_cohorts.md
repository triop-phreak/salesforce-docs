---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e561c5cf4549d2ed2bd44ef8ca9ce6e78a2033f5ee2da0a20c1193fcce58916
title: Create Program Cohorts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/cm_create_program_cohorts.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.cm_create_program_cohorts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8323bce535853beb77c1464f53ff77e2ee664d25d4e0b20d16300be7cf90820d
description: Create your program cohorts.
products:
  - Nonprofit
release: "264"
---
# Create Program Cohorts

Create your program cohorts.

- **[Work With Program Cohorts](https://help.salesforce.com/s/articleView?id=sfdo.cm_create_program_cohorts.htm&release=264.0.0&type=5)**  
    Use Program Cohorts to group Program Engagements based on program cycle, location, date, or any other metric that's meaningful to your organization.
- **[Create a Program Cohort](https://help.salesforce.com/s/articleView?id=sfdo.cm_create_program_cohorts.htm&release=264.0.0&type=5)**  
    Create Program Cohorts to group Program Engagements together for tracking and reporting purposes.
- **[Add Program Engagements to a Program Cohort](https://help.salesforce.com/s/articleView?id=sfdo.cm_create_program_cohorts.htm&release=264.0.0&type=5)**  
    You can add multiple Program Engagements to a Program Cohort from a Program Engagement list view, provided you have permission to edit the objects and records on that list.

## Work With Program Cohorts

Use Program Cohorts to group Program Engagements based on program cycle, location, date, or any other metric that's meaningful to your organization.

An example Program Cohort is anyone enrolled in a support group for a particular program cycle.

## Create a Program Cohort

Create Program Cohorts to group Program Engagements together for tracking and reporting purposes.

1. Click the **Program Cohorts** tab.
2. Click **New**.
3. Enter a Program Cohort Name.
4. Select a Status.
5. Select the Program.
6. Provide a description of the Program Cohort and its purpose.
7. Set the start and end dates.
8. Click **Save**.

## Add Program Engagements to a Program Cohort

You can add multiple Program Engagements to a Program Cohort from a Program Engagement list view, provided you have permission to edit the objects and records on that list.

This is helpful if you want to segment clients you've recently enrolled in a Program into Program Cohorts, or if you're creating a new Program Cohort for all the Program Engagements in a Program.

Depending on [what your admin has enabled](https://help.salesforce.com/s/articleView?id=sfdo.cm_configure_cohort_mass_update.htm&release=264.0.0&type=5 "Allow users to add multiple Program Engagements to a single Program Cohort directly from a Program Engagement list view."), the process to add Program Engagements to a Program Cohort from a list view will involve either using a quick action or using enhanced list view functionality.

1. Click the **Program Engagements** tab.
2. From ![List view control icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/listviewscontrol.png), select **New**.
3. Enter a list view name, for example Add Program Engagements to Cohort, then click
    
    **Save**.
4. From ![List view control icon](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/listviewscontrol.png), select **Select Fields to Display**.
5. Move **Stage** and **Program Cohort** from Available Fields to Visible Fields, then click **Save**.
6. Optionally, click **Add Filter** to add filters so you can easily find the Program Engagements to add to the Program Cohort.
7. Depending on what your admin has enabled:
    
    - If you see the **Add to Program Cohort** button:
        
        - Select the Program Engagements to add.
        - Click **Add to Program Cohort**.
        - Search for and select the Program Cohort, then click **Save**.
        - Click **OK**.
    - Or, if you don't see the **Add to Program Cohort** button:
        
        - If your list view has multiple record types, filter the list view by a single record type.
        - Select the Program Engagements to add to the Program Cohort.
        - Next to one of the selected Program Engagements, in the Program Cohort column, click ![Edit](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/pencilIcon.png) .
            
            - Search for and select a Program Cohort.
            - Select **Update selected items**.
            - Click **Apply**.
                
                ![Mass update using a list view](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-case_management-264-0-0-production-enus/02cfa330-9fae-4cac-bfcb-9e4ae0636000/resources-product/images/inlinemassedit.png)
        - Click **Save**.