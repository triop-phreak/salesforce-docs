---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 5d8a9637e458d31c6798430f29df9f3c856a45b31f34d06354d36cdeedbd29fe
title: Change the Contribution Tiers
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/service_change_the_contribution_tiers.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.service_change_the_contribution_tiers.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 564ded8060377b29bfe828f268c25c248eeb0efc1cb825c692a33a20e6d864f4
description: Salesforce provides default contribution tiers. You can change the list of tiers and their labels. The AI-Selected Tier and Confirmed Tier fields share the set of tier picklist values. When you change the tier values for one field, the values change for both fields.
products:
  - Service Cloud
release: "264"
---
# Change the Contribution Tiers

Salesforce provides default contribution tiers. You can change the list of tiers and their labels. The AI-Selected Tier and Confirmed Tier fields share the set of tier picklist values. When you change the tier values for one field, the values change for both fields.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d76153e38">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d76153e38 ">To edit tier values:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d76153e38 ">Customize Application</td>

          </tr>
        </tbody>
      </table>

1. From Setup, in Object Manager, select **Swarm Member**.
2. Click **Fields & Relationships**.
3. Click **AI-Selected Tier**.
4. Edit the values.
    
    ![AI-Selected Tier picklist values in Object Manager.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/service_change_the_contribution_tiers.png)
5. If needed, save your changes.

This screenshot shows how the fields appear in the user interface when the reviewer reviews the suggested tier and rationale.

![Swarm member contribution fields, including the AI suggested tier and reviewer note.](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support-264-0-0-production-enus/31718fcb-ed98-4ffd-9162-762632f9a202/support/images/swarming/service_change_the_contribution_tiers_ui.png)

#### See Also

- [_Salesforce Help_: Default Contribution Tiers](https://help.salesforce.com/s/articleView?id=service.service_default_contribution_tiers.htm&release=264.0.0&type=5 "Contribution Analysis comes with three default tiers. Tiers describe the kind of contribution a member made. They aren't scores or rankings. Several members in a swarm can share the same tier.")
- [_Salesforce Help_: Contribution Fields on the Swarm Member Object](https://help.salesforce.com/s/articleView?id=service.service_contribution_fields_on_the_swarm_member_object.htm&release=264.0.0&type=5 "Contribution Analysis adds fields to the Swarm Member object. Different entities populate these fields. The field labels in the object and user interface can differ.")
- [_Salesforce Help_: Review AI-Suggested Contribution Tiers for Swarm Members](https://help.salesforce.com/s/articleView?id=service.service_review_ai_suggested_contribution_tiers_for_swarm_members.htm&release=264.0.0&type=5 "When an agentic swarm closes, Contribution Analysis automatically evaluates member activity to suggest a contribution tier and rationale for each participant. To ensure swarm members receive accurate recognition and targeted coaching based on their real impact in resolving cases, support managers can confirm or refine these AI suggestions. For instance, Contribution Analysis suggests an Observer tier for a participant who only follows along during a case swarm. During the next coaching session, the manager uses this insight to guide the team member on how to take a more active role in resolving cases, such as sharing technical hypotheses or proposing fixes.")