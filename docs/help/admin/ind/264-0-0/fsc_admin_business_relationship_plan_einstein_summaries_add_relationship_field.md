---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b93fd9b719c31cec5198c453539232297d374d54c10b78f4bef6380d835a12ad
title: Add Relationship Summary Field Component to Account Plan Record Page
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_business_relationship_plan_einstein_summaries_add_relationship_field.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_business_relationship_plan_einstein_summaries_add_relationship_field.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: da0472d433d0b39906edd4aca60467c3d16a8a2d43d56d41a0a4f60bfe9a8fca
description: Make the Relationship Summary component available to your relationship managers by adding it to the account plan record page. Relationship Managers can use the relationship summary to generate a business synopsis of their client account.
products:
  - Financial Services
release: "264"
---
# Add Relationship Summary Field Component to Account Plan Record Page

Make the Relationship Summary component available to your relationship managers by adding it to the account plan record page. Relationship Managers can use the relationship summary to generate a business synopsis of their client account.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience in <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions that have FSC Sales &amp; Service license or the FSC Sales license and Einstein for Sales Add-On enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d197119e60">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d197119e60 ">To create and save Lightning pages in the Lightning App Builder:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d197119e60 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Object Manager, and then select **Object Manager**.
2. In the Quick Find box, enter Account Plan, and then select **Account Plan**.
3. Click **Lightning Record Pages**, and then select **Account Plan Record Page**.
4. Click **Edit**.
    
    Make sure that you have migrated your record page to Dynamic forms. If not, click the Details tab, in the Record Detail component pane, and then click **Upgrade Now** to start the Dynamic Forms migration wizard.
5. Create a Summary tab and drag the **Field Section** component onto the Summary tab of your page layout.
6. Drag the **Relationship Summary** field onto the field section.
7. In the field component properties pane, in the Prompt Template field, find and select **Summarize a Relationship**.
8. Save your changes, and then activate the page, if necessary.
9. Similarly, add a Relationship Summary Field Component to the Account Plan Lightning page in the Commercial Banking App.

#### See Also

- [Migrate a Record Page to Dynamic Forms](https://help.salesforce.com/s/articleView?id=platform.dynamic_forms_migrate.htm&type=5&language=en_US)