---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bc780dd4ace9c27fc1b66d5106a6aa01adfd560eeddc89c7e70d3094a2d06a94
title: Extend Intelligent Appointment Management Workflows by Using APIs and Invocable Actions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_appointment_management_apis_invocable_actions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_appointment_management_apis_invocable_actions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8c30edc8ae8ce285c051edff7f9ef747bf7c2da3d45580737efaae8f968d68d5
description: Use APIs and invocable actions to improve appointment management workflows helping users create, update, and cancel appointments. Customize end-to-end appointment management experiences for agents by using invocable actions to create Agentforce actions. Develop custom user experiences for patient self-scheduling workflows with public APIs.
products:
  - Health
release: "264"
---
# Extend Intelligent Appointment Management Workflows by Using APIs and Invocable Actions

Use APIs and invocable actions to improve appointment management workflows helping users create, update, and cancel appointments. Customize end-to-end appointment management experiences for agents by using invocable actions to create Agentforce actions. Develop custom user experiences for patient self-scheduling workflows with public APIs.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
      <colgroup>
        <col>
      </colgroup>
      <tbody>
        <tr class="">
          <td class="slds-cell-wrap" style="vertical-align:top;">
            <p>Available in: Lightning Experience</p>
            <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health
              Cloud</p>
          </td>

        </tr>
      </tbody>
    </table>

## Invocable Actions

Use invocable actions to create custom Agentforce actions.

- Book Appointment: Supports booking or creating an appointment.
- Update Appointment: Supports updating an existing appointment.
- Cancel Appointment: Supports canceling an existing appointment.
- Get Slots: Supports fetching available appointment slots for one or more resources.
- Get Resources: Supports searching for available resources based on a set of search criteria.

## Public APIs

Use public APIs to support customized self-scheduling workflows.

- Book Appointment: Create an appointment
- Update Appointment: Update an existing appointment.
- Cancel Appointment: Cancel an existing appointment.
- Get Slots: Fetch the appointment slots associated with a resource (provider or asset).
- Get Resources: Fetch the available resources based on a set of search criteria.

#### See Also

- [Design and Implement Agents](https://help.salesforce.com/s/articleView?id=ai.copilot_intro.htm&language=en_US)
- [Add User Identification to Agentforce Actions](https://help.salesforce.com/s/articleView?id=ai.service_agent_secure_actions_implement.htm&language=en_US)