---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 60f195f13626a58f28b9b3dbeeffcddb6eb22b0f795f60b4d3a463571ca72ed6
title: Use Advanced Scheduling and Decision Tables
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_advanced_therapy_management_use_advanced_scheduling_and_decision_tables.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_use_advanced_scheduling_and_decision_tables.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: dc1fde2e77ab001d5954aa778aca50ebbb76b49d9a0f9886a586ee53c124e48a
description: Provide flexibility for users to find appropriate appointment slots with Advanced Scheduling settings. Accommodate operational and regulatory variances in lead time based on country or service territory. Help users select their preferred locations for performing therapy processes based on priority-based override rules. Customize field lists that store therapy task data according to the country of enrollment.
products:
  - Life Sciences
release: "264"
---
# Use Advanced Scheduling and Decision Tables

Provide flexibility for users to find appropriate appointment slots with Advanced Scheduling settings. Accommodate operational and regulatory variances in lead time based on country or service territory. Help users select their preferred locations for performing therapy processes based on priority-based override rules. Customize field lists that store therapy task data according to the country of enrollment.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud
              or Life Sciences Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

Find out the requirements for using advanced scheduling and creating override rules.

| Functionality | Requirement |
| --- | --- |
| To override default lead time of work types | Enable Advanced Scheduling and generate decision table |
| To set up service territory prioritization rules | Enable Advanced Scheduling and generate decision table |
| To customize field lists and make mandatory fields optional | Generate decision table |
| To create custody records by overriding the custody verification type | Generate decision table |

- **[Enable Advanced Scheduling Settings](https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_advanced_scheduling.htm&release=264.0.0&type=5)**  
    To set up location-based prioritization rules and overrule the default lead time of therapy processes, activate advanced scheduling for therapies.
- **[Configure Decision Tables to Override Default Settings](https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_orchestration_override_default_configurations_with_decision_tables.htm&release=264.0.0&type=5)**  
    Override default lead times, field optionality, and custody verification type for a specific set of conditions by first creating decision tables.
- **[Set Up Service Territory Prioritization Rules](https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_service_territory_prioritization_rules.htm&release=264.0.0&type=5)**  
    Help users search for available slots in their preferred work procedure step locations with service territory prioritization rules. For every parent service territory where a therapy is held, configure a set of child service territories where work procedure steps are held, with a priority number assigned to each set.
- **[Override Default Lead Time Based on Hierarchy](https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_override_default_lead_time_based_on_hierarchy.htm&release=264.0.0&type=5)**  
    The time required to complete a therapy can differ based on geographical region, service territory, or the therapy stage or step. Accommodate these differences in lead time by overriding the default lead time of a work type step.
- **[Override Optionality of Mandatory Fields Based on Hierarchy](https://help.salesforce.com/s/articleView?id=ind.hc_admin_advanced_therapy_management_override_field_optionality.htm&release=264.0.0&type=5)**  
    Help users capture therapy data according to the requirements of the country or service territory where the therapy is performed. Display a customized list of fields and make optional fields mandatory for a combination of conditions, based on the priority number assigned to each combination.