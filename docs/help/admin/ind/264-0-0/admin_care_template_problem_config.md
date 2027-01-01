---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d10bb3a2eb87d039d40926e13a5fe5c443455f08196ce64381e0f83fb51dfc86
title: Create a Care Plan Template Problem
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/admin_care_template_problem_config.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.admin_care_template_problem_config.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b2c7cb32bebfccaf5bd4ed1c867d43380f0e980dbe4f98c65dc08eb2e5bed689
description: Care plan template problems are health diagnoses, such as high blood pressure or diabetes, that can be reused for different patients. Care coordinators can use care plan template problems to provide standardized care across similar problems and patients. You can create a care plan template problem to use in your care plan template.
products:
  - Health
release: "264"
---
# Create a Care Plan Template Problem

Care plan template problems are health diagnoses, such as high blood pressure or diabetes, that can be reused for different patients. Care coordinators can use care plan template problems to provide standardized care across similar problems and patients. You can create a care plan template problem to use in your care plan template.

### Required Editions

Create a template problem for a specific care plan template, directly from that template’s related list. You can also create a custom Care Plan Template Problems tab and add the tab to the Health Cloud custom apps. You can include any additional fields you need to the Care Plan Template Problem object’s page layout.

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

1. If you’re creating a template problem for a specific template directly, go to that record’s related list. And then click **New** for Care Plan Template Problems.
    
    If you’ve created a custom Care Plan Template Problems tab, go to App Launcher, select the Care Plan Template Problems tab, and click **New**.
2. Enter the following:
    
     
    | Field | Description |
    | --- | --- |
    | Care Plan Problem Name | Name of the problem for the care plan template. |
    | Care Plan Template | Name of the care plan template this problem is related to. |
    | Description | Provide a brief description of the problem that is being addressed. |
    | Active | Select to activate this care plan template problem and make it available to apply to a patient or member. |
    | Sort Order | Indicates the vertical order in which this problem appears on the care plan template. |
    | Priority | The priority of the care plan problem such as low, normal, or high. |
    | Category | Indicates the category of ailments the template problem belongs to. |
3. Click **Save**. The new template problem opens in a new tab.