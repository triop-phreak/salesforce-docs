---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 47f39f2cddb2387d65a877bc57ce63c2e4c2e6176c009d776def378d2534e43d
title: Create Action Plan Templates for Inspection Visits in Public Sector
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_admin_concept_associate_at_st_apt.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_associate_at_st_apt.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 98c570413e1a64fff7f3dbe38ee8301d3f5c9bc5f34a614fc145a0545ca52bbf
description: Create a template that includes all of the tasks required for a specific type of inspection in Public Sector. Use the template to create an action plan of that type for a specific inspection visit.
products:
  - Public Sector
release: "264"
---
# Create Action Plan Templates for Inspection Visits in Public Sector

Create a template that includes all of the tasks required for a specific type of inspection in Public Sector. Use the template to create an action plan of that type for a specific inspection visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d114038e65">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d114038e65 ">To create an action plan template for an inspection: </td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d114038e65 ">Industries Visit</td>

          </tr>
        </tbody>
      </table>

## Create the Action Plan Template

Create an action plan template that includes tasks to complete on an inspection visit. For example, create action plan templates for health and safety, food safety, cannabis dispensary establishment, salon establishment, other types of inspections.

1. From the App Launcher, find and select **Action Plan Templates**.
2. Click **New**.
3. Enter a name for the template. For example, enter Salon Establishment.
4. For Target Object, select **Visit**.
5. For Action Plan Type, select **Assessment Execution**.
6. Save your changes.

## Add Assessment Task Definitions to the Template

Add assessment task definitions for the tasks that inspectors need to complete on the visit.

1. On the action plan template record page, click **Add Assessment Task Definition**.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note You can’t add assessment task definitions to a published action plan template.
2. Search for and select an assessment task definition. For example, select **Salon Establishment**.
3. To define the task sequence, enter a number for the display order.
    
    The task without a display order number is considered the first task when you specify a sequence for the other tasks.
4. To make the task mandatory, select **Is Required**.
5. Save your changes.

## Add a Signature Task to the Template

Add a task to the action plan template to capture a signature at the end of the visit.

1. On the action plan template record page, click **New Signature Task**.
2. Enter a name and, optionally, a description for the signature task.
3. To make the task mandatory, select **Required**.
4. Save your changes.

## Publish the Template

Publish the inspection action plan template so that your users can use it to create action plans for specific visits.

On the action plan template record page, click **Publish Template**.

#### See Also

- [Create an Inspection Visit in Public Sector](https://help.salesforce.com/s/articleView?id=ind.psc_user_concept_create_inspections.htm&release=264.0.0&type=5 "Create visits with associated action plan templates, and assign visits to an inspector.")