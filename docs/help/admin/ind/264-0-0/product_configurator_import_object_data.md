---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 709a721ffca8683a3252cf84dee47c631c07e4fd560101123a28042df0e7180c
title: Import Data from Salesforce Objects to Use in Constraint Models
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/product_configurator_import_object_data.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.product_configurator_import_object_data.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 0a322f9d9b4ed4520000d3e07a475eb5ccffaa5a4e836b2603baeb093283cc6a
description: Import data from a standard or custom Salesforce object to use in a table constraint in a constraint model. The imported data populates the columns and rows in the table constraint in CML, and saves you the step of manually entering the data.
products:
  - Revenue Cloud
release: "264"
---
# Import Data from Salesforce Objects to Use in Constraint Models

Import data from a standard or custom Salesforce object to use in a table constraint in a constraint model. The imported data populates the columns and rows in the table constraint in CML, and saves you the step of manually entering the data.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions of Revenue Cloud with <a href="https://help.salesforce.com/s/articleView?id=ind.revenue_licenses_areas_and_features.htm&amp;release=264.0.0&amp;type=5" title="Your Revenue Cloud license determines the functional areas, solutions, and Billing features available in your Salesforce org.">the Revenue Cloud Growth license or the Revenue Cloud Advanced license</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d32526e83">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d32526e83 ">To import object data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d32526e83 ">Product Configuration Constraints Designer permission set</td>

          </tr>
        </tbody>
      </table>

Only the first 10,000 records with a maximum of 10 custom fields from the Salesforce object are imported.

1. In Setup, enter Permission Sets in Quick Find and select Permission Sets.
2. Select the Constraint Rules Engine Licenseless permission set. If the Constraint Rules Engine Licenseless permission set for the Platform Integration User isn't available in your org, contact Salesforce Customer Support.
3. In the Apps section of the setup page for Constraint Rules Engine Licenseless permission set, select Object Settings.
4. Locate and select the object whose data you want to import to a table constraint.
5. On the Object Settings page for the object, select Edit. Enable Read, Create, Edit, Delete, View All Records, and View All Fields permissions, then save your changes.
6. To confirm that the permissions are enabled, open Object Manager and select the object whose data you want to import.
7. Select Object Access. On the Permission Sets tab, confirm that the Constraint Rules Engine Licenseless permission set is listed, with Read, Create, Edit, and Delete permissions enabled.
8. To load the imported data into a constraint, in CML Editor, write an expression in the constraint model code. Use the `SalesforceTable` keyword and include the table name and column names.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_example.png)

Example

In this example, data is imported to a table with four columns. The suffix `__c` indicates that the data is from a Salesforce custom object.

`constraint(table(attr1, attr2, attr3, attr4, SalesforceTable("tablename__c","column1name__c,column2name__c,column3name__c,column4name__c")));`

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-revenue-264-0-0-production-enus/862fa9a9-c7e1-41c6-8de2-bc031bfbaf6a/images/icon_note.png)

Note If the table data is deployed when the constraint model is activated, and you add records to the table after constraint model activation, to fetch the new table data at runtime you must deactivate and reactivate the constraint model.