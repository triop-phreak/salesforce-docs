---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8764ef7a74e053c9eac3228203de212df8f8088d6d4f95b39d36d557ca3093eb
title: Define Picklist Values for Apex Action Inputs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_extend_define_picklist_values_for_apex_action_inputs.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_extend_define_picklist_values_for_apex_action_inputs.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 67f41eaaa3acb9412e6bb692d3e98dc8d3ca1d4d23002404dd6f5f09d0e10d02
description: Developers can provide picklist options for Apex action input parameters to simplify action configuration. Developers use the ProvidedValuesList standard additional attribute to specify comma-separated values or reference an Apex class that extends DynamicPicklist. Each input parameter supports up to 500 total picklist values. In Flow Builder, users select valid values from the input parameter’s picklist, which reduces configuration errors.
products:
  - Cross Cloud
release: "262"
---
# Define Picklist Values for Apex Action Inputs

Developers can provide picklist options for Apex action input parameters to simplify action configuration. Developers use the ProvidedValuesList standard additional attribute to specify comma-separated values or reference an Apex class that extends DynamicPicklist. Each input parameter supports up to 500 total picklist values. In Flow Builder, users select valid values from the input parameter’s picklist, which reduces configuration errors.

**Where:** This change applies to Lightning Experience and Salesforce Classic. It’s available in Enterprise, Performance, Unlimited, and Developer editions.

**How:** Developers define picklist values by using a static list or dynamic Apex class in an InvocableActionExtension metadata file. Each input parameter can have up to 500 total values, regardless of which approach you use.

Developers use the `ProvidedValuesList` standard additional attribute to specify a comma-separated list of static values. They can optionally include labels for one or more values by using a pipe delimiter.

```
<targets>
  <targetType>ActionParameter</targetType>
  <targetName>MyAction.myParameter</targetName> <!-- Replace with the action and parameter name -->
  <attributes>
    <key>ProvidedValuesList</key>
    <dataType>String</dataType>
    <value>value1|Label 1, value2|Label 2, value3|Label 3</value>
  </attributes>
</targets>
```

To use dynamic values, developers reference an Apex class that extends `VisualEditor.DynamicPicklist` by using the `apex://URI` format. The class's `getValues()` method defines the picklist logic and returns the values. Dynamic picklist logic runs when users configure the action in Flow Builder, so efficient logic prevents timeouts during action configuration.

```
<targets>
  <targetType>ActionParameter</targetType>
  <targetName>MyAction.myParameter</targetName> <!-- Replace with the action and parameter name -->
  <attributes>
    <key>ProvidedValuesList</key>
    <dataType>String</dataType>
    <value>apex://MyNamespace.MyDynamicPicklistClass</value> <!-- Replace with the Apex class -->
  </attributes>
</targets>
```

The dynamic picklist logic runs when users configure the action in Flow Builder.