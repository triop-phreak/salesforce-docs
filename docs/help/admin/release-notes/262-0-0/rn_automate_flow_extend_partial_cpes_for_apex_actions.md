---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 869a51933edab3e0ffdc518cbee44768339b5360d540f06ba39cd83f3f5f2889
title: Add Custom Property Editors to Individual Apex Action Inputs
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_automate_flow_extend_partial_cpes_for_apex_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_automate_flow_extend_partial_cpes_for_apex_actions.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1afb22ca48e2e28678110efb575349650dc5218ca4b7af52f41890d1f2422802
description: Developers can now build and assign custom property editors (CPE) to individual input parameters rather than entire Apex actions. A Lightning web component (LWC) can control a single input parameter or manage multiple related parameters. Input parameters without CPEs continue to use the standard property editor in Flow Builder. This approach gives developers fine-grained control over parameter configuration with less complexity.
products:
  - Cross Cloud
release: "262"
---
# Add Custom Property Editors to Individual Apex Action Inputs

Developers can now build and assign custom property editors (CPE) to individual input parameters rather than entire Apex actions. A Lightning web component (LWC) can control a single input parameter or manage multiple related parameters. Input parameters without CPEs continue to use the standard property editor in Flow Builder. This approach gives developers fine-grained control over parameter configuration with less complexity.

**Where:** This change applies to Lightning Experience and Salesforce Classic. It’s available in Enterprise, Performance, Unlimited, and Developer editions.

**How:** Developers create an LWC and reference it in an InvocableActionExtension metadata file for an Apex action input parameter. Developers can create multiple CPEs for different parameters in the same action, but each parameter can belong to only one CPE.

For example, an Apex action called MyAction includes two related input parameters: assigneeType and assignee. Developers create the myCustomEditor LWC to show the related parameters together. First, they use the `CpeName` attribute to assign the myCustomEditor LWC to the primary input parameter, assigneeType:

```
<targets>
  <targetType>ActionParameter</targetType>
  <targetName>MyAction.assigneeType</targetName> <!-- Replace with your action and primary parameter name -->
  <attributes>
    <key>CpeName</key>
    <dataType>String</dataType>
    <value>c:myCustomEditor</value><!-- Replace with your Lightning web component name -->
  </attributes>
</targets>
```

Then, they use the `ConfiguredBy` attribute to add assignee as a dependent input parameter to the same CPE:

```
<targets>
  <targetType>ActionParameter</targetType>
  <targetName>MyAction.assignee</targetName><!-- Replace with your action and parameter name -->
  <attributes>
    <key>ConfiguredBy</key>
    <dataType>String</dataType>
    <value>assigneeType</value><!-- Replace with your primary parameter name -->
  </attributes>
</targets>
```

Now when an action element in a flow references MyAction, its property panel uses myCustomEditor to manage the assigneeType and assignee input parameters. Other input parameters use the standard property editor. To control the vertical display sequence of input parameters in the action’s property panel, developers use the `Order` attribute. When a CPE controls multiple input parameters, the primary input parameter's `Order` attribute determines where the CPE appears in the vertical sequence.