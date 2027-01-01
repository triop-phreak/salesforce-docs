---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 7030b30f0b973878db972d5ea5c80f26e5c980216eaefe17e333bb31f1f7e79c
title: Streamline Metadata Selection for Apex Action Inputs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_builder_assign_metadata_types_to_apex_input_parameters.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_builder_assign_metadata_types_to_apex_input_parameters.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e717aae7a58a1b55947bf4817576322097eec7b7189bc897e36edda956f59e3a
description: Developers can streamline metadata record selection for users who configure Apex actions in Flow Builder. When defining their Apex actions, developers assign setup entity types to input parameters. Then users can select from valid records in Flow Builder, avoiding errors when they configure the action.
products:
  - Cross Cloud
release: "262"
---
# Streamline Metadata Selection for Apex Action Inputs

Developers can streamline metadata record selection for users who configure Apex actions in Flow Builder. When defining their Apex actions, developers assign setup entity types to input parameters. Then users can select from valid records in Flow Builder, avoiding errors when they configure the action.

**Where:** This change applies to Lightning Experience and Salesforce Classic. It’s available in Enterprise, Performance, Unlimited, and Developer editions.

**How:** Developers configure setup entity types for input parameters by using three InvocableActionExtension metadata attributes.

The required `SetupReferenceObjectNameForAutomaticSetup` attribute specifies which metadata type provides the selection options. Supported types include CustomMetadata, NamedCredential, StaticResource, Report, and Document.

The optional `SetupReferenceObjectLabelForAutomaticSetup` attribute customizes the label shown in Flow Builder for the metadata record field. This label defaults to Name.

The optional `SetupReferenceFilterConditionForAutomaticSetup` attribute applies a filter condition to limit which metadata records appear in the picker for Flow Builder users.

```
<targets>
 <targetType>ActionParameter</targetType>
 <targetName>MyAction.myParameter</targetName> <!-- Replace with the action and parameter name -->
 <attributes>
   <key>SetupReferenceObjectNameForAutomaticSetup</key>
   <dataType>String</dataType>
   <value>NamedCredential</value> <!-- Required: Specify the metadata type -->
 </attributes>
 <attributes>
   <key>SetupReferenceObjectLabelForAutomaticSetup</key>
   <dataType>String</dataType>
   <value>Credential Name</value> <!-- Optional: Customize the UI label (defaults to "Name") -->
 </attributes>
 <attributes>
   <key>SetupReferenceFilterConditionForAutomaticSetup</key>
   <dataType>String</dataType>
   <value>Type = 'External'</value> <!-- Optional: Filter which records appear in the picker -->
 </attributes>
</targets>
```

When developers package their Apex actions for distribution, Salesforce automatically detects the metadata dependencies and includes them in the package.

In Flow Builder, users select metadata records by developer name for the configured Apex action input parameters. The action receives the resolved metadata record ID at run time. Referential integrity prevents users from selecting invalid records and protects in-use metadata records from deletion.