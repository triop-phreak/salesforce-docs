---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 73597176a7120f8cfb6c3e3fffc0cad3708bc6bfcdb7494d6ea6199174711a09
title: Create Custom Settings
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/platform/264-0-0/cs_about.md
canonical_url: https://help.salesforce.com/s/articleView?id=platform.cs_about.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 676322748e2ce4394042f3a6b442eb277a7fa5a2b79618da7a3c51d70a1ec0b9
description: Use custom settings to create custom sets of data, or to create and associate custom data for an org, profile, or user.
products:
  - Salesforce Platform
  - Security
release: "264"
---
# Create Custom Settings

Use custom settings to create custom sets of data, or to create and associate custom data for an org, profile, or user.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Available in: Salesforce Classic and Lightning Experience.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: <strong>Group</strong>, <strong>Professional</strong>, <strong>Developer</strong>, <strong>Enterprise</strong>,
                <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Database.com</strong> Editions.
              </p>
              <p style="margin-bottom:0;">Packages aren’t
                available in <strong>Database.com</strong>.</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d222135e87">User
              Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d222135e87 ">Customize Application</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d222135e87 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Custom settings are similar to custom objects in that they let you customize org data. Unlike custom objects, which have records based on them, custom settings let you utilize custom data sets across your org. Custom settings also let you distinguish particular users or profiles based on custom criteria.

Custom settings data is exposed in the application cache, which enables efficient access without the cost of repeated queries to the database. This data can then be used by formula fields, validation rules, flows, Apex, and SOAP API

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_note.png)

Note If you're thinking of using List Custom Settings, consider using [Custom Metadata Types](https://help.salesforce.com/s/articleView?id=platform.custommetadatatypes_overview.htm&type=5&language=en_US) instead. Unlike List Custom Settings, you can migrate the records of Custom Metadata Types using Packages or Metadata API tools.

1. Review the protection and privacy options.
2. Create the custom setting.
3. Add fields and data.
4. Reference the custom setting data in your application using formula fields, validation rules, Apex, or SOAP API.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-platform-extend_click-264-0-0-production-enus/10f98577-1468-4443-9139-c38ee686c999/images/icon_example.png)

Example

These examples illustrate how you can use custom settings.

- A shipping application requires users to fill in the country codes for international deliveries. By creating a list setting of all country codes, users have quick access to this data without needing to query the database.
- An application calculates and tracks compensation for its sales reps, but seniority determines commission percentages. By creating a hierarchy setting, the administrator can associate a different commission percentage for each profile in the sales organization. Within the application, one formula field can then be used to calculate compensation for all users. The personalized setting at the profile level inserts the correct commission percentage.
- An application displays a map of account locations, the best route to take, and traffic conditions. This information is useful for sales reps, but account executives only want to see account locations. By creating a hierarchy setting with custom checkbox fields for route and traffic, you can enable this data for just the Sales Rep profile.

- **[Protection and Privacy Options for Custom Settings](https://help.salesforce.com/s/articleView?id=platform.cs_schema_settings.htm&release=264.0.0&type=5)**  
    Manage the visibility and permissions of custom settings.
- **[Define Custom Settings](https://help.salesforce.com/s/articleView?id=platform.cs_define.htm&release=264.0.0&type=5)**  
    Create custom sets of data.
- **[View and Edit Custom Settings](https://help.salesforce.com/s/articleView?id=platform.cs_detail.htm&release=264.0.0&type=5)**  
    After you create a custom setting, you can view the details of the custom setting, manage the custom setting, and add fields.
- **[View Custom Settings Usage and Data](https://help.salesforce.com/s/articleView?id=platform.cs_view_data.htm&release=264.0.0&type=5)**  
    View the percentage of custom settings data your org has used.
- **[Grant Permissions on Custom Settings](https://help.salesforce.com/s/articleView?id=platform.cs_grant_permission.htm&release=264.0.0&type=5)**  
    By default, access to custom settings is limited through the Restrict access to custom settings org-wide preference. Admins can grant API Read access through profiles and permission sets to users without the Customize Application permission.
- **[Grant Read Access to All Custom Settings](https://help.salesforce.com/s/articleView?id=platform.cs_grant_all_permissions.htm&release=264.0.0&type=5)**  
    Admins with the Customize Application permission can grant API read access to all custom settings.
- **[Access Custom Settings with Code](https://help.salesforce.com/s/articleView?id=platform.cs_accessing.htm&release=264.0.0&type=5)**  
    You can access custom settings from Apex, SOAP API, and formulas.
- **[Custom Settings Limits and Considerations](https://help.salesforce.com/s/articleView?id=platform.cs_limits.htm&release=264.0.0&type=5)**  
    When working with custom settings, be aware of the following considerations and limits on the amount of cached data.