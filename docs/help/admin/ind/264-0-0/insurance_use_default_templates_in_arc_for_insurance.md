---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 69898da8c4150c7a40c6b10613f5ec83729fdbe815090298ddf170d5e2c47388
title: Use Default Templates in the Actionable Relationship Center for Insurance
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/insurance_use_default_templates_in_arc_for_insurance.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.insurance_use_default_templates_in_arc_for_insurance.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fd15f6f0615260961edb5c60de66f602be9031d77c32ee8e5db21c52e2d2e344
description: Use preconfigured ARC graph templates to build relationship graphs for Insurance.
products:
  - Insurance
release: "264"
---
# Use Default Templates in the Actionable Relationship Center for Insurance

Use preconfigured ARC graph templates to build relationship graphs for Insurance.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="vertical-align:top;" id="d172010e38">User Permissions Needed </th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d172010e38 ">To create an ARC Relationship Graph:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d172010e38 ">
              <p>Financial Services Cloud Extension</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Customize Application</p>
            </td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Actionable Relationship Center, and then select **Actionable Relationship Center**.
2. Click **New Relationship Graph**, and then click **Default Templates**.
3. Click **Insurance Personal Lines** or **Insurance Commercial Lines**.
    
    The Insurance Personal Lines ARC graph is used for personal lines customers and contains nodes for contacts, insurance policies, and claims.
    
    ![The Insurance Personal Lines ARC graph.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/insurance_personal_lines_arc_template.png)
    
    The Insurance Commercial Lines ARC graph is used for commercial lines customers and contains nodes for account members, related accounts, insurance policies, and account claims.
    
    ![The Insurance Commercial Lines ARC graph.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/insurance/images/i/insurance_commercial_lines_arc_template.png)
    
    ![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-insurance-264-0-0-production-enus/7b52d3e4-d96f-4dce-814d-f6685ffac77d/images/icon_note.png)
    
    Note To set up and view the Insurance Commercial Lines template, you must allow users to relate a contact to multiple accounts and enable the Use Many-to-Many Relationships Insurance Setting.
    
    SEE ALSO
    
    [_Salesforce Help_: Set Up Contacts to Multiple Accounts](https://help.salesforce.com/s/articleview?id=sales.shared_contacts_set_up.htm&type=5)
    
    [_Salesforce Help_: Actionable Relationship Center (ARC)](https://help.salesforce.com/s/articleview?id=ind.fsc_admin_arc_overview.htm&type=5)

- **[Enable the Use Many-to-Many Relationships Insurance Setting](https://help.salesforce.com/s/articleView?id=ind.insurance_enable_the_use_many-to-many_relationships_insurance_setting.htm&release=264.0.0&type=5)**  
    Give insurance agents the tools to handle many-to-many relationships.