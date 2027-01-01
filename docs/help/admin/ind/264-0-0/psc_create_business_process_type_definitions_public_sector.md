---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4d52c1113a2f4dae2cb57d9dadb96b6e7b096b2a32b8f0f28faff4dfb428f545
title: Create Business Process Type Definitions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_create_business_process_type_definitions_public_sector.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_create_business_process_type_definitions_public_sector.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 40e096d8b862d92fea7388793c7869954f14c5842fed090509de1a77078bc069
description: Define the types of business processes that are applied in your Public Sector rule, such as approving an application for an individual or for a business.
products:
  - Public Sector
release: "264"
---
# Create Business Process Type Definitions

Define the types of business processes that are applied in your Public Sector rule, such as approving an application for an individual or for a business.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d87716e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d87716e60 ">To set up Decision Explainer entities:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d87716e60 ">Decision Explainer Service Access</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Decision Explainer, and then select **Business Process Type Definition**.
2. Click **New Business Process Type Definition**.
3. For Label, enter a name and then press Tab to autopopulate the Developer Name. For example, enter License Application.
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-public_sector_solutions-264-0-0-production-enus/776863a4-c7b6-4110-a3b9-d721b3e5e30d/images/icon_note.png)
    
    Note The developer name for application subtype definitions is limited to 10 characters. If your label is too long, write a shorter one, or delete some characters from the auto-populated developer name. Try to keep them similar. Keep in mind that every developer name must be unique.
4. Optionally, enter a Description.
5. From the Application Usage Type field, select the application’s domain that best defines the application’s subtype. For example, select **Explainability Service**.
6. Save your changes, or save them and create another business process type definition.