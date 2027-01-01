---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d9499e5591b118bf3141f5821d49d1c6f18d586cf6085cefb3115601d8d6a192
title: Configure Time Off Territory Rules
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/lsc_time_off_territory_configure_rules.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.lsc_time_off_territory_configure_rules.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 916d75331893a55453ebd419c1b3c55e687402841124b1efa45d074b81b96888
description: Control how Time Off Territory (TOT) events interact with other activities. These rules determine whether TOT events can be created alongside other activities, helping prevent scheduling conflicts and ensuring alignment with organizational policies. You can also configure the TOT rules for custom downtime categories.
products:
  - Life Sciences
release: "264"
---
# Configure Time Off Territory Rules

Control how Time Off Territory (TOT) events interact with other activities. These rules determine whether TOT events can be created alongside other activities, helping prevent scheduling conflicts and ensuring alignment with organizational policies. You can also configure the TOT rules for custom downtime categories.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Life Sciences Cloud, Life Sciences Cloud for Customer Engagement Add-on license, and the Life Sciences Customer Engagement managed package.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d103780e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d103780e68 ">To manage time off territory settings:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d103780e68 ">Life Sciences Commercial Admin permission set</td>

          </tr>
        </tbody>
      </table>

Prerequisite: To apply TOT rules to your configured downtime categories, make sure you've created custom picklist values for the Downtime Category field of the Territory User Downtime object.

1. From the App Launcher, find and select **Admin Console**.
2. Select **Time Off Territory** and then select **Time Off Territory**.
3. Turn on Time Off Territory Rules.
    
    This is an org-wide setting. When this setting is inactive, standard validations are enforced without rule-based configuration. In this case, Time Off Territory entries aren’t allowed during visits, non-business hours and holidays.
4. For TOT Event Type, select whether you want to apply the TOT rule to a standard event or a custom event.
    - To apply the rule to standard TOT events, select **Downtime Type**.
    - To apply the rule to custom TOT events, select **Downtime Category**.
5. Select the profile for which you want to apply the Time Off Territory rules. To apply the rules to all the profiles in the org, select **Default**.
6. Select a rule for which you want to set the parameters.
    - Select an existing rule to update its parameters.
    - Select **Default** to set the default rule parameters.
    - To create a new rule and its parameters, select **New Rule**, and then enter a name for it.
7. Select the parameters for the default rule.
    
    The default rule determines whether a time-off entry can be created during an event. It applies to all the associated TOT types.
8. To override the default rule for a specific TOT type, update the values for the events in the corresponding row. If you don’t select a value, the default rule is applied for the TOT type for the event.
9. Save your changes.