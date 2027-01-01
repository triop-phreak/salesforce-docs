---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b8c311caa332ae120c5898cbefe0d25c5d2946a2ede5a8b53f93542626e2b597
title: Add the Catalog and Qualification Rule Procedure Names in Action Launcher Properties
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/fsc_admin_add_the_catalog_and_qualification_rule_procedure_names_in_action_launcher_properties.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.fsc_admin_add_the_catalog_and_qualification_rule_procedure_names_in_action_launcher_properties.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 6cb394a18dae5b3e5fd69443740a36a7cbaf72cd21309927748e87693fd0d821
description: To make the qualified service process products visible to your users and customers on the Action Launcher component, add the names of the service catalog and expression set in the properties of the Action Launcher. Your service agents can search for and invoke the service process products that are defined using Service Process Studio and cataloged using Product Catalog Management.
products:
  - Financial Services
release: "264"
---
# Add the Catalog and Qualification Rule Procedure Names in Action Launcher Properties

To make the qualified service process products visible to your users and customers on the Action Launcher component, add the names of the service catalog and expression set in the properties of the Action Launcher. Your service agents can search for and invoke the service process products that are defined using Service Process Studio and cataloged using Product Catalog Management.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with the <a href="https://help.salesforce.com/s/articleView?id=ind.fsc_admin_prerequisites_configure_eligibility_rules_user_access_control_service_processes.htm&amp;release=264.0.0&amp;type=5" title="To configure eligibility rules and access control for your service processes, you must first make the service processes available as service process products. You can list service processes as products by syncing service process definitions in Service Process Studio to Product Catalog Management. Before you sync service process definitions, review these considerations.">required licenses</a></td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d173663e72">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d173663e72 ">To enable users to view eligible service process products in the Action
              Launcher:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d173663e72 ">
              <p>Industry Service Excellence</p>
              <p>AND</p>
              <p style="margin-bottom:0;">Product Catalog Management
                Designer</p>
            </td>

          </tr>
        </tbody>
      </table>

1. Edit the record page of a Person Account in Lightning App Builder.
2. Drag the Action Launcher component onto the page.
3. In the component properties pane, enter these details.
    1. In Action Launcher Configuration, select **Service catalog**.
    2. In Service Catalog, select **ServiceProcessesProductsCatalog**.
    3. In Expression Set, select **AccountUserQualificationProcedure**.
        
        ![action launcher properties](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-financial_services-264-0-0-production-enus/a449f975-8086-4d84-b508-f3bfa9baf033/financial_services/images/service_process_eligibility_rules/action_launcher_props.png)
    4. Save your changes, and then activate the page if necessary.

#### See Also

- [Add the Action Launcher Component to a Page](https://help.salesforce.com/s/articleView?id=ind.add_the_action_launcher_component_to_a_page.htm&type=5&language=en_US)