---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d3566361a4b2563098032f45cfd1af83f3ae3120e39651d90d21399c9fe71c3e
title: Create a Code Set
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/mfg_warranties_codeset.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.mfg_warranties_codeset.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: d89fc6a645ed19e5a051ca4d6781af3ae854d21f8431fbd1c1e48ee0661770f2
description: Establish a robust set of service standards that can be accurately and consistently used in various operations performed by your company. Define a code set to standardize the definition of a situation or an activity, for example for code sets for labor activities, product defects, and expenses.
products:
  - Manufacturing
release: "264"
---
# Create a Code Set

Establish a robust set of service standards that can be accurately and consistently used in various operations performed by your company. Define a code set to standardize the definition of a situation or an activity, for example for code sets for labor activities, product defects, and expenses.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d20481e63">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d20481e63 ">To create and update Code Sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d20481e63 ">Warranty Lifecycle Management permission set</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Code Set**.
2. Click **New**.
3. Provide these details.
    
    | Field | Description |
    | --- | --- |
    | Name | The name of the code. |
    | Source System | The system that defines the context and the meaning for the code. |
    | System Version | The version of the source system the code belongs to. |
    | Code | The code that represents this code set. |
    | Code Set Type | The type of the code set. |
    | Effective Date | The start date of the code set’s effective period. |
    | End Date | The end date of the code set’s effective period. |
    | Active | Indicates whether the code set is active. |
    | Primary | Indicates whether the code set is the primary code set for the concept. That is, it was selected manually by a user instead of being selected by an automated process. |
    | Custom Code | Indicates whether the code set is defined by a specific organization, as opposed to being recognized across the industry. |
    | Code Description | Description of the code set. |
4. Save your changes.
    
    ![A Code Set record](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-manufacturing-264-0-0-production-enus/ad85a6ab-9a3d-4896-a5a7-95e41aa58ef2/manufacturing/images/code_set.png)