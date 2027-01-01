---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: e4d83e1b2338eae2bb676db0d282898cbc36d7d88f66212641d4bebdb31c4611
title: Configure Prerequisites for Compliance Management with Agentforce
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_configure_prerequisites_for_compliance_management_with_agentforce.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_configure_prerequisites_for_compliance_management_with_agentforce.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 163ffd985616a5da239c437b075ea869580e4464b17a43462ca01cac23c6c7d1
description: Before you set up the agent to assist compliance officers, complete these prerequisites.
products:
  - Public Sector
release: "264"
---
# Configure Prerequisites for Compliance Management with Agentforce

Before you set up the agent to assist compliance officers, complete these prerequisites.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

## Set Up Licensing, Permitting, and Inspections

See [Licensing and Permitting Prerequisites](https://help.salesforce.com/s/articleView?id=ind.psc_license_permit_prerequisites.htm&type=5&language=en_US) and [Inspections Setup](https://help.salesforce.com/s/articleView?id=ind.psc_admin_concept_configureinspections.htm&type=5&language=en_US).

## Know Data Requirements for the Agent

Make sure that these source objects have valid data to provide context for the agent actions.

- Regulatory Code: If possible, create regulatory code records with the exact names as given in the policy documents. This practice ensures that the Regulatory Code field reflects the value when the agent creates the regulatory code violation record.
- Visit
- Visited Party: Make sure that the visited party’s primary contact has a valid email ID.

## Assign Admin and Compliance Officer Permissions

Required Editions

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
          <colgroup>
            <col style="width:50%">
            <col style="width:50%">
          </colgroup>
          <thead class="slds-text-title_caps ">
            <tr class="">
              <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d49154e146">User Permissions Needed</th>
            </tr>
          </thead>
          <tbody>
            <tr class="">
              <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d49154e146 ">
                <p style="margin-bottom:0;">To assign permission sets and permission set groups:</p>
              </td>

              <td class="slds-cell-wrap" style="vertical-align:top;" headers="d49154e146 ">
                <p>Assign Permission Sets</p>
                <p>AND</p>
                <p style="margin-bottom:0;">View Setup and Configuration</p>
              </td>

            </tr>
          </tbody>
        </table>

Assign these permission sets to anyone who sets up the Compliance Management agent.

- Access Agentforce Default Agent
- Data Cloud Architect
- Industries Visit
- Prompt Template Manager
- Public Sector Access

Assign these permission sets to the compliance officers or anyone who works with the Compliance Management agent.

- Agentforce for Public Sector
- Data Cloud User
- Industries Visit
- Prompt Template User
- Public Sector Access
- Public Sector Field Access

## Enable Features for Compliance Management with Agentforce

1. Enable Einstein generative AI and Compliance Management skills.
    1. From Setup, in the Quick Find box, enter Einstein Setup, and then select **Einstein Setup**.
    2. Turn on **Turn on Einstein**.
    3. In Setup, in the Quick Find box, enter Einstein Generative AI Settings, and then, select **Einstein Generative AI Settings**.
    4. Turn on **Einstein Generative AI for Public Sector**.
    5. Under Agentforce, turn on **Compliance Management Skills**.
2. Enable Agentforce.
    1. In Setup, in the Quick Find box, enter Agentforce, and then select **Agentforce Agents**.
    2. Turn on **Agentforce**.

#### See Also

- [Assign Permission Set Groups to Users](https://help.salesforce.com/s/articleView?id=platform.perm_set_groups_assign.htm&language=en_US)
- [Assign Permission Set to Users](https://help.salesforce.com/s/articleView?id=xcloud.assign_permission_set_to_user.htm&language=en_US)
- [Create Users](https://help.salesforce.com/s/articleView?id=ind.psc_admin_create_users.htm&language=en_US)