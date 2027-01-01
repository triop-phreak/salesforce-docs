---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3412990840d4c601b9114acd539242ee2a2f8b36d6b1ba661c66be3616553142
title: External Objects in Salesforce Connect
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/platform_connect_considerations_compatibility.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.platform_connect_considerations_compatibility.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a165259c472f6ccc3b14aafab969d12f1cd8c7cae090e3f3bc495a2f316de059
description: External objects behave similar to custom objects except that they map to data stored outside Salesforce in an external data source. Each external object maps to a data table, and the object fields map to accessible table columns.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# External Objects in Salesforce Connect

External objects behave similar to custom objects except that they map to data stored outside Salesforce in an external data source. Each external object maps to a data table, and the object fields map to accessible table columns.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">Available in: both Salesforce Classic and Lightning Experience (not for high-data-volume
            external objects)</td>

        </tr>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: <strong>Developer</strong> Edition</p>
            <p style="margin-bottom:0;">Available for an extra cost
              in: <strong>Enterprise</strong>, <strong>Performance</strong>, and <strong>Unlimited</strong>
              Editions</p>
          </td>

        </tr>
      </tbody>
    </table>

As with custom objects, you must create custom tabs to display external object data in Salesforce. When you add a custom tab to an app in Salesforce Classic, it appears as a tab. When you add a custom tab to an app in Lightning Experience, it appears as an item in the app’s navigation bar and in the App Launcher. See [Create a Custom Object Tab](https://help.salesforce.com/s/articleView?id=creating_custom_object_tabs.htm&language=en_US).

To know the field types that you can create for external objects, see [Custom Field Types](https://help.salesforce.com/s/articleView?id=custom_field_types.htm&language=en_US). Some special behavior for text and number fields on external objects.

- Text fields: Make sure that the field length matches the length of the associated field on the external object to avoid any display or edit issues.
- Number fields: Ensure that the specified length can contain all digits to the left of the decimal point in external values. If the numeric value from an external system doesn’t fit within the length of the associated number field on the external object, the value is blank in your Salesforce org. If you notice blank numeric field values, adjust Length and Decimal Places for the number field on the external object to accommodate more digits to the left of the decimal point. If the digits to the right of the decimal point in the external values don’t fit within the specified decimal places, the value is truncated.

When a custom field on an external object record is displayed, leading and trailing spaces are removed from the field value. Keep this behavior in mind when you filter by a field that contains leading or trailing spaces. For example, include the leading and trailing spaces in the following SOQL query to match the values that are stored in the external system. However, the spaces aren’t displayed in the query results.

```sql
SELECT FirstName__c FROM Buyers__x WHERE FirstName__c = ' Test '
```

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Formulas and roll-up summary fields can’t reference fields on external objects.

## Record IDs for Salesforce Connect External Objects

The first time a data row is retrieved from an external system, the external object record is assigned a Salesforce ID. Record IDs can change and aren't permanent identifiers. For a persistent ID, use an external ID. See [Understanding Changes to External Object ID (x00) Format and Recommended Best Practices](https://help.salesforce.com/s/articleView?id=005232955&type=1&language=en_US).

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note Salesforce IDs aren’t assigned to external object records that are associated with high-data-volume external data sources.

## Features Not Supported

- Set up data with external objects
    - Merge Fields
    - Schema Builder
    - Validation Rules
    - Custom fields
        - Field types not supported
            - Auto-Number (available only with the cross-org adapter for Salesforce Connect)
            - Currency (available only with the cross-org adapter for Salesforce Connect)
            - Formula
            - Geolocation
            - Master-Detail Relationship
            - Picklist and Picklist (Multi-select) (available only with the cross-org adapter for Salesforce Connect)
            - Roll-up Summary
            - Text (Encrypted)
            - Text Area (Rich)
        - Lookup filter on relationship fields
        - Default field values
    - External lookups and indirect lookups to external objects that have composite keys
- [Record-level security](https://trailhead.salesforce.com/en/content/learn/modules/data_security/data_security_records) to manage data access for external objects
- Record types to customize external data
- Productivity Tools
    - Activities, Events, and Tasks
    - Attachments
    - Files (only for cross-org adapter)
    - Notes

To understand specific behavior and limitations, refer to considerations that apply to the corresponding Salesforce Connect adapter.

#### See Also

- [External Object Relationships](https://help.salesforce.com/s/articleView?id=platform.external_object_relationships.htm&release=264.0.0&type=5 "External objects support standard lookup relationships, which use the 18-character Salesforce record IDs to associate related records with each other. However, data that’s stored outside your Salesforce org often doesn’t contain those record IDs. Therefore, two special types of lookup relationships are available for external objects: external lookups and indirect lookups.")
- [Considerations for Object Relationships](https://help.salesforce.com/s/articleView?id=relationships_considerations.htm&language=en_US)
- [External Data Sources With Salesforce Connect](https://help.salesforce.com/s/articleView?id=platform.platform_connect_writable_external_objects.htm&release=264.0.0&type=5 "Salesforce Connect uses external data sources to access data that's stored outside your Salesforce org. You must configure an external data source and synchronize it to map its tables with external objects in Salesforce.")
- [Manage Custom Objects](https://help.salesforce.com/s/articleView?id=dev_objectedit.htm&language=en_US)