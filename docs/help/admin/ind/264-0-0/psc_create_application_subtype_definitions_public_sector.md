---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6e5ddb1c2b7a15e108a7dae123883d56b8a2efc40a0342e3789831a97c1cff2f
title: Create Application Subtype Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_application_subtype_definitions_public_sector.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_application_subtype_definitions_public_sector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 26a92db9d57a66889023e96d9e8399ca9b58a4b940c26794fb7bb1caca2ea593
description: Define the types of applications used in your Decision Explainer entities, such as a licensing application or a permit application.
products:
  - Public Sector
release: "264"
---
# Create Application Subtype Definitions

Define the types of applications used in your Decision Explainer entities, such as a licensing application or a permit application.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d24596e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d24596e60 ">To set up Decision Explainer entities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d24596e60 ">Decision Explainer Service Access</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Decision Explainer, and then select **Application Subtype Definition**.
2. Click **New Application Subtype Definition**.
3. For Label, enter a name and then press Tab to autopopulate the Developer Name. For example, enter Licensing and Permitting.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note The developer name for application subtype definitions is limited to 10 characters. If your label is too long, write a shorter one, or delete some characters from the auto-populated developer name. Try to keep them similar. Keep in mind that every developer name must be unique.
4. Optionally, enter a Description.
5. From the Application Usage Type field, select the application’s domain that best defines the application’s subtype. For example, select **Explainability Service**.
6. Save your changes, or save them and create another application subtype definition.