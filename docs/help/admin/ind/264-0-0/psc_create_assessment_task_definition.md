---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c917ba1d6957caecfc90b1efe19c4771169322fe190e16c156f6513356a19758
title: Create Assessment Task Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_assessment_task_definition.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_assessment_task_definition.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 150560ca23c04984980d628f9ca0b05d0e3fd20a5cd123f0634b1f570871c5bb
description: Group assessment indicator definitions into assessment task definitions for inspectors to use during a site visit.
products:
  - Public Sector
release: "264"
---
# Create Assessment Task Definitions

Group assessment indicator definitions into assessment task definitions for inspectors to use during a site visit.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87455e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87455e60 ">To create assessment task definitions:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87455e60 ">Industries Visit</td>

          </tr>
        </tbody>
      </table>

When an inspector conducts an onsite inspection, they use an Action Plan that includes a checklist of assessment tasks to complete. Create assessment task definitions to represent groups of tasks or questions for an inspector to complete, and relate the assessment task definitions to assessment indicator definitions.

To create an assessment task definition:

1. From the App Launcher, find and select **Assessment Task Definitions**.
2. Click **New**.
3. Enter a name and, optionally, a description. For example, for Name, enter Salon Establishment.
4. For Assessment Task Definition Task Type, select **Inspection Checklist**.
5. Save your changes.
    
    Next, relate the task to the applicable assessment indicator definition.
6. On the assessment task definition's Assessment Indicator Definition related list, click **Add**.
7. Search for and select an assessment indicator definition. For example, select **Is the license for each barber at the establishment displayed in a conspicuous place?**
8. For Display Order, enter a number for the definition in the sequence of tasks to check.If you specify a display order for all but one definition, the item without the display order becomes the first task to complete during a visit.
9. Save your changes.