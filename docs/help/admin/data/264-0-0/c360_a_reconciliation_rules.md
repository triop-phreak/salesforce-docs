---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c6ccfd1ab5428b6f3721f874627fbd72404df3218cebbcf27eece61b05cbeea2
title: Identity Resolution Reconciliation Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_reconciliation_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_reconciliation_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 83a9a1424ef237b55293dcce64559adb9b53e1b62e9273e4574502bc9422fc8d
description: A reconciliation rule specifies how to select a single value to save to a unified field that can’t have multiple values, such as an individual’s name, during the identity resolution process. Reconciliation rules are set at the object level and can be overridden by field-specific reconciliation rules. The reconciliation process doesn’t delete or change any source profile data, update your connected source systems, or tell you which source data to use when working with your customers.
products:
  - Data 360
release: "264"
---
# Identity Resolution Reconciliation Rules

A reconciliation rule specifies how to select a single value to save to a unified field that can’t have multiple values, such as an individual’s name, during the identity resolution process. Reconciliation rules are set at the object level and can be overridden by field-specific reconciliation rules. The reconciliation process doesn’t delete or change any source profile data, update your connected source systems, or tell you which source data to use when working with your customers.

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_note.png)

Note Reconciliation rules don’t apply to contact points such as email or phone number. All contact points remain part of a unified profile, so all contact points are available when creating activations for segments on unified profile. Use the source priority order in activations to make sure you deliver a contact point from the desired source to your activation target.

The reconciliation process determines only what information is shown in the unified profile. It isn’t intended to determine a “best” value for a field across all applications. Reconciled values are shorthand used to summarize and label a customer 360 profile.

Unified link objects connect your unified profile to all source data so that you can choose which view of the customer to use. Use your unified profiles to guide you to the best source data to use in your use case.

## Reconciliation Rule Settings

Select a reconciliation rule for a field based on the type of data that field holds and your organization’s preferences.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:27.548209366391184%">
          <col style="width:72.45179063360881%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64665e50">Reconciliation Rule</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d64665e53">Definition</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Reconciliation Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d64665e50 ">Last Updated</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d64665e53 ">
              <p>This rule specifies that the value from the most recently updated record must
                be selected for inclusion in the unified profile.</p>
              <p>The Last Updated record is
                determined by the Last Modified Date field on your primary data model object. This
                reconciliation rule is available only when the Last Modified Date field is mapped
                from the data stream.</p>
              <p style="margin-bottom:0;">If matching records have the same last updated date
                and time, a value is selected alphabetically.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Reconciliation Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d64665e50 ">Most Frequent</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d64665e53 ">
              <p>This rule specifies that the most frequently occurring value must be selected
                for inclusion in the unified profile.</p>
              <p>If Ignore Empty Values is selected, the
                identity resolution process doesn’t select null values, even if null is the most
                frequently occurring value for the field.</p>
              <p style="margin-bottom:0;">If values occur at identical rates
                of frequency, the last updated value is selected.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Reconciliation Rule" class="slds-cell-wrap" style="vertical-align:top;" headers="d64665e50 ">Source Priority</td>

            <td data-label="Definition" class="slds-cell-wrap" style="vertical-align:top;" headers="d64665e53 ">
              <p>This rule sorts your data lake objects in order of most to least preferred for
                inclusion in the unified profile. </p>
              <p>To stabilize ID values, use the Source Priority
                reconciliation rule on ID fields.</p>
              <p> If Ignore Empty Values is selected, the
                identity resolution process selects the highest-priority non-null value.</p>
              <p style="margin-bottom:0;">If
                records from the same source are matched, individual fields within the record are
                reconciled according to field-level reconciliation rules. If the field-level
                reconciliation rule is also source priority, the last updated value is
                selected.</p>
            </td>

          </tr>
        </tbody>
      </table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-data-data_cloud-264-0-0-production-enus/9eeed500-1241-4bf2-9284-6242f4e82e6c/images/icon_example.png)

Example Suppose a unified profile is created with data from multiple sources that contain different data about a customer’s first name. For example, the First Name field is Samantha in the first source and Sam in the second source.

If the active reconciliation rule for the field is Last Updated and the second source was modified most recently, the value from the second source is selected for the unified profile's First Name. The reconciled value, Sam, is used in segmentation and activation.

However, if the active reconciliation rule for the field is Source Priority and the first data source is prioritized above the second data source, the reconciled value is Samantha.

- **[Set a Default Reconciliation Rule](https://help.salesforce.com/s/articleView?id=data.c360_a_reconciliation_rules_setdefault.htm&release=264.0.0&type=5)**  
    Set a default reconciliation rule for each object in your identity resolution ruleset. The default reconciliation rule tells the identity resolution process how to select values for all fields in an object.
- **[Override an Object’s Default Reconciliation Rule](https://help.salesforce.com/s/articleView?id=data.c360_a_reconciliation_rules_setfieldspecific.htm&release=264.0.0&type=5)**  
    Override an object’s default reconciliation behavior by applying a reconciliation rule to a specific field.
- **[Reconciliation Rule Warnings](https://help.salesforce.com/s/articleView?id=data.c360_a_reconciliation_rules_warnings.htm&release=264.0.0&type=5)**  
    Reconciliation rule warnings help you identify fields to change or review. You can ignore a reconciliation rule warning. Identity resolution processes run even with these warnings.

#### See Also

- [_Salesforce Help_: Reconciliation Rule Warnings](https://help.salesforce.com/s/articleView?id=data.c360_a_reconciliation_rules_warnings.htm&release=264.0.0&type=5 "Reconciliation rule warnings help you identify fields to change or review. You can ignore a reconciliation rule warning. Identity resolution processes run even with these warnings.")
- [_Salesforce Help_: Set a Default Reconciliation Rule](https://help.salesforce.com/s/articleView?id=data.c360_a_reconciliation_rules_setdefault.htm&release=264.0.0&type=5 "Set a default reconciliation rule for each object in your identity resolution ruleset. The default reconciliation rule tells the identity resolution process how to select values for all fields in an object.")
- [_Salesforce Help_: Override an Object’s Default Reconciliation Rule](https://help.salesforce.com/s/articleView?id=data.c360_a_reconciliation_rules_setfieldspecific.htm&release=264.0.0&type=5 "Override an object’s default reconciliation behavior by applying a reconciliation rule to a specific field.")