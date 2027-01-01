---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ebf12062face04c7686e7f4c5db8293f27b4869dd5b26d47c5c7c874e4892d84
title: ConnectApi.OrganizationSettings
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_organization.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_organization.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 7ba0f2e07f611ea6e6afa401a215123d022c82a407bba8bc305b10fb11461d6b
description: Org settings.
---
# ConnectApi.OrganizationSettings

Org settings.

| Name | Type | Description | Available Version |
| --- | --- | --- | --- |
| accessTimeout | Integer | Amount of time after which the system prompts users who have been inactive to log out or continue working. | 28.0 |
| features | [ConnectApi.Features](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_features.htm "Features available to the context user in the org.") | Information about features available in the org. | 28.0 |
| maintenanceInfo | [List](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list "Contains methods for the List collection type.")<[ConnectApi.MaintenanceInfo](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_maintenance_info.htm "Information about the upcoming scheduled maintenance for the organization.")\> | Information about a list of upcoming scheduled maintenances for the org. | 34.0 |
| name | String | Org name. | 28.0 |
| orgId | String | 18-character ID for the org. | 28.0 |
| userSettings | [ConnectApi.UserSettings](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_usersettings.htm "Settings specific to a user.") | Information about the org permissions for the user. | 28.0 |