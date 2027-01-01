---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 02a46c9ce0d04eedf09dda2cfeb7691bb67d899686099e985b3378bfae9b1b60
title: Create a Carbon Credit Project Record
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/netzero_manager_create_carbon_credit_project_record.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.netzero_manager_create_carbon_credit_project_record.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5daa87a8591d327f800ba83e84f75e74d5eac0584c8f08d4001b894a0094f54c
description: Create a record for the environmental project that generates carbon credits by removing greenhouse gasses or preventing a certain quantity of greenhouse gasses from being released to the atmosphere.
products:
  - Net Zero
release: "264"
---
# Create a Carbon Credit Project Record

Create a record for the environmental project that generates carbon credits by removing greenhouse gasses or preventing a certain quantity of greenhouse gasses from being released to the atmosphere.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d33720e72">Permission Set Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d33720e72 ">To enter and modify data:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d33720e72 ">
              <p>Net Zero Cloud Manager</p>
              <p> OR</p>
              <p style="margin-bottom:0;">Net Zero Cloud Admin</p>
            </td>

          </tr>
        </tbody>
      </table>

To create a carbon credit project record:

1. From Carbon Credit Projects, click **New**.
2. Enter the name of the environmental project.
3. Select the type of mitigation associated with this carbon credit project. Carbon credit projects can be one of these mitigation types:
    
    - Avoidance of greenhouse gas (GHG) emissions. For example, preventing deforestation or building a wind farm to generate electricity.
    - Reduction of GHGs in the atmosphere. For example, setting up a methane gas capture project at a landfill.
    - Removal of emissions from the atmosphere. For example, through biological sequestration such as reforestation.
    - Sequestration or capturing and storing atmospheric CO2 through technology-based sequestering. For example, setting up a direct air capture (DAC) plant.
4. Select the account of the organization that develops the emissions reduction project and provides the carbon credits; or create a supplier record. See [Create Suppliers](https://help.salesforce.com/s/articleView?id=ind.netzero_manager_energy_service_providers.htm&release=264.0.0&type=5 "Add your suppliers, such as energy service providers ahead of time to avoid duplication. For example, enter the utility providers for your buildings, renewable energy service providers associated with renewable energy contracts, and the suppliers represented in your procurement data.").
5. Select the type of the carbon credit project.
6. Select the organization name that defines the standards for voluntary emissions reduction credits.
7. Enter the unique identifier that's assigned by the registry to the carbon credit project.
8. Enter the name of the registry that lists the carbon credit projects.
9. Select the additional benefits related to the carbon credit project.
10. Enter the name of the organization that verified the carbon credit project.
11. Enter the name of the organization that's funding the carbon credit project.
12. Enter the method that's used to adjust the carbon credits during the lifecycle of the project.
13. Enter the external identifier of the data that is imported for the carbon credit project.
14. Enter information for any optional fields.
15. Save your changes.