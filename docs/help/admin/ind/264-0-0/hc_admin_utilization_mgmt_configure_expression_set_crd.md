---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 452812b50d760fcd1d3213051ce4c737a49269c279ed5d0cb47b2b5198770f6f
title: Configure Expression Set to Determine Coverage Information Extensions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_utilization_mgmt_configure_expression_set_crd.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_utilization_mgmt_configure_expression_set_crd.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8388709a9b2605a5978d63214629eb64924f2868d6ab999b2e254922ed8ad2c7
description: Reference the decision matrix for determining coverage information in the pre-built CDS_DetermineCoverageExtensions expression set. Create resources for each input and output variable defined in the decision matrix. Then, map the variables to the resources.
products:
  - Health
release: "264"
---
# Configure Expression Set to Determine Coverage Information Extensions

Reference the decision matrix for determining coverage information in the pre-built CDS\_DetermineCoverageExtensions expression set. Create resources for each input and output variable defined in the decision matrix. Then, map the variables to the resources.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions with Health Cloud</p>
            </td>

          </tr>
        </tbody>
      </table> <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col>
          <col>
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d225500e68">User Permissions Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d225500e68 ">To create, update, and delete expression sets:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d225500e68 ">Rule Engine Designer</td>

          </tr>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d225500e68 ">To use a decision matrix in Business Rules Engine:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d225500e68 ">Rules Engine Runtime</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **Expression Set Templates**.
2. Open CDS\_DetermineCoverageExtensions.
3. In the Lookup Table Details field, enter the name of the decision matrix you created and select it to reference it in the expression set.
4. Create a variable resource for each input and output variable defined in the decision matrix.
    1. Click ![Resource manager](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/resource_manager_exp_set_builder.png), then click **Add Resource**.
    2. Select the resource type, enter the resource name, and select the data type. For example, to add a resource for CPTCode, select **Variable** as the resource type, enter MemberCPTCode as the resource name, and select **Text** as the data type.
    3. Repeat these steps for each input and output variable.
    4. Click **Done**.
5. In the lookup table element you added, click **Map Variables**.
6. Map each input and output variable in the decision matrix to the corresponding resource you created. For example, to map the CPTCode input variable, select Map as the action, then search and select **MemberCPTCode** as the resource.
    
    ![CRD lookup table mapping](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-health-264-0-0-production-enus/1d2c2db9-61f7-4fd8-a818-aec5aac8a532/health/images/crd_lookup_table_mapping.png)
7. When you complete the mapping for each variable, click **Done**.
8. Save your work.

#### See Also

- [_Salesforce Help:_ Expression Sets](https://help.salesforce.com/s/articleView?id=ind.expression_sets.htm&type=5&language=en_US)