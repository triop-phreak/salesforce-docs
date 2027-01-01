---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f362f81fdc70b76e3a1b32164b2b6ceef06a34c5dada50937891fe706f919706
title: Configure Sales Org for New Display Records
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/modeler_vscode_master_detail_extn_configure_sales_org_for_new_displays.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.modeler_vscode_master_detail_extn_configure_sales_org_for_new_displays.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a724a07a77ca3fbb7d90cdb5cea66c209840fb06b9489a71fa6bbafc02502c87
description: Use Visual Studio Code based Modeler to set a sales organization for new display records to ensure that all data is accurate, consistently organized and categorized, making it easier for sales reps to access and manage information effectively. Sales reps can quickly locate the relevant display data without having to manually input the sales org each time.
products:
  - Consumer Goods
release: "264"
---
# Configure Sales Org for New Display Records

Use Visual Studio Code based Modeler to set a sales organization for new display records to ensure that all data is accurate, consistently organized and categorized, making it easier for sales reps to access and manage information effectively. Sales reps can quickly locate the relevant display data without having to manually input the sales org each time.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods Cloud is enabled</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d14381e60">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d14381e60 ">To configure sales org in properties in VS Code Modeler</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d14381e60 ">Customizer, Developer</td>

          </tr>
        </tbody>
      </table>

1. In Visual Studio (VS) Code based Modeler, add this attribute to DsBoMyDisplay\_sf.datasource.xml.
    
    ```
    <Attribute name="salesOrg" table="Display__c" column="Sales_Org__c" />
    ```
2. In BoMyDisplay.businessobject.xml, add this simple property:
    
    ```
    <SimpleProperty name="salesOrg" type="DomSalesOrg" dataSourceProperty="salesOrg" />
    ```
3. In BoMyDisplay.AfterCreateAsync.bl.js, add this code to set the sales org property:
    
    ```
    var promise=when.resolve(result);
        	me.setObjectStatus(STATE.NEW | STATE.DIRTY);
    me.setSalesOrg(ApplicationContext.get('user').getBoUserSales().getSalesOrg());
    me.mySetEARights();
    ```
4. Save your changes.
5. To check for validation errors, build the contracts by running this command: `sf modeler workspace build`