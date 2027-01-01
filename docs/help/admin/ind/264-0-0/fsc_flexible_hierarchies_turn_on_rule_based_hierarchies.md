---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 8e5e1aefaf04e6b60c256643c38403d5f5af0a76024a484dc1613723bd8e2f38
title: Turn On Rule-Based Hierarchies
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_flexible_hierarchies_turn_on_rule_based_hierarchies.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_turn_on_rule_based_hierarchies.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6ac305263b6a3052f0bb56cfb12edbae463406aa5de6bd2b2df53d51fed784c8
description: Turn on rule-based hierarchies so that Salesforce can automatically create and update flexible hierarchies from configured rules instead of building each hierarchy manually.
products:
  - Financial Services
release: "264"
---
# Turn On Rule-Based Hierarchies

Turn on rule-based hierarchies so that Salesforce can automatically create and update flexible hierarchies from configured rules instead of building each hierarchy manually.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Unlimited</strong> and <strong>Agentforce</strong> Editions</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d29950e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d29950e68 ">To turn on rule-based hierarchies:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d29950e68 ">
              <p>Customize Application</p>
              <p>AND</p>
              <p>View Setup and
                Configuration</p>
              <p>AND</p>
              <p style="margin-bottom:0;">FSC Sales</p>
            </td>

          </tr>
        </tbody>
      </table>

Make sure that Flexible Hierarchies is turned on, and the basic setup is complete.

![Important](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/images/icon_important.png)

Important After you turn on rule-based hierarchies, you can't turn it off.

Rule-based hierarchies use the rules that you configure for a hierarchy type to identify eligible root records and to determine how Salesforce relates records within the generated hierarchies.

1. From Setup, in the Quick Find box, find, and select **Salesforce Go**.
2. On the home page, search for and select **Flexible Hierarchies**.
3. Click **Keep Going**.
4. Under **Unlock Advanced Functionality**, toggle on **Turn On Rule-Based Hierarchies**.

[Add roles as picklist values on the Flexible Hierarchy Node object](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_roles.htm&release=264.0.0&type=5 "A role signifies the specific functionality of a node within the hierarchy. Add the picklist values for the Role field on the Flexible Hierarchy Node object."), and then [configure rules to build and maintain flexible hierarchies](https://help.salesforce.com/s/articleView?id=ind.fsc_flexible_hierarchies_configure_rules.htm&release=264.0.0&type=5 "Define how Salesforce selects and organizes records in a flexible hierarchy based on object field values. Reuse the rules to create and update hierarchies as your data changes.") for the hierarchy types that you want to use with rule-based hierarchies.