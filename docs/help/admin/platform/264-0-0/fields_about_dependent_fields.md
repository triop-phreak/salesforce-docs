---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 464c9a53801303bf7845536fa0b481e8e27291e6e2ec43359fdac9c585b6370a
title: Dependent Picklists
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/fields_about_dependent_fields.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.fields_about_dependent_fields.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 29247e8c7cc0376461301192ca158996800b34fa2b6924761f6afab28cdf5788
description: Use a dependent picklist to help your users enter accurate and consistent data. A dependent picklist is a custom or multi-select picklist for which the valid values depend on the value of another field, called the controlling field. A controlling field can be any picklist (with at least one and fewer than 300 values) or checkbox field on the same record.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Dependent Picklists

Use a dependent picklist to help your users enter accurate and consistent data. A dependent picklist is a custom or multi-select picklist for which the valid values depend on the value of another field, called the controlling field. A controlling field can be any picklist (with at least one and fewer than 300 values) or checkbox field on the same record.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All</strong> Editions</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Example

For example, you can define a Reason custom picklist on opportunities and make its valid values depend on the value of the Stage picklist like this:

- If Stage is Closed Won, the valid values for Reason are `Superior features` or `Lower price`.
- If Stage is Closed Lost, the valid values for Reason are `Inferior features`, `Higher price`, or `Company viability`.

- **[Define a Dependent Picklist](https://help.salesforce.com/s/articleView?id=platform.fields_defining_field_dependencies.htm&release=264.0.0&type=5)**  
    Specify a dependent picklist and its values for your org.
- **[Use the Field Dependency Matrix](https://help.salesforce.com/s/articleView?id=platform.fields_using_the_field_dependency_matrix.htm&release=264.0.0&type=5)**  
    The field dependency matrix lets you specify the dependent picklist values that are available when a user selects each controlling field value. The top row of the matrix contains the controlling field values, while the columns list the dependent field values. Use this matrix to include or exclude values. Included values are available in the dependent picklist when a value in the controlling field is selected. Excluded fields aren’t available in the dependent picklist for the selected controlling field value.
- **[Edit Dependent Picklists](https://help.salesforce.com/s/articleView?id=platform.fields_editing_field_dependencies.htm&release=264.0.0&type=5)**  
    Modify field dependencies in picklists.
- **[Delete Picklist Dependencies](https://help.salesforce.com/s/articleView?id=platform.fields_deleting_field_dependencies.htm&release=264.0.0&type=5)**  
    If you no longer want the values of a dependent picklist to depend on a controlling field, delete its dependency. Deleting the dependency removes the logic that defines how the values of the picklist depend on the controlling field, but doesn't delete the fields or affect their data.
- **[Dependent Picklist Considerations](https://help.salesforce.com/s/articleView?id=platform.fields_dependent_field_considerations.htm&release=264.0.0&type=5)**  
    When defining dependent picklists, review these considerations.