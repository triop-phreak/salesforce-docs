---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 0e313a3acbc819bc6b3d2b5973dded4f7c87e68c431df299784bcef003250f81
title: Configure Report Dimension
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/tpm_rtr_concept_dimension_meta.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_dimension_meta.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: c1e980cf5ebc09db3b5137e4420d772e9fb9e8e2b78af119f24ea76b04e2aae6
description: For every sales org, you can define only one instance of a specific report dimension. For example, a sales organization can have only one product report dimension.
products:
  - Consumer Goods
release: "264"
---
# Configure Report Dimension

For every sales org, you can define only one instance of a specific report dimension. For example, a sales organization can have only one product report dimension.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition">
        <colgroup>
          <col>
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Available in: Lightning Experience</p>
              <p style="margin-bottom:0;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions where Consumer Goods
                Cloud is enabled</p>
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
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:center;vertical-align:top;" id="d91613e66">User Permissions
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d91613e66 ">To configure a report dimension:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d91613e66 ">CGCloud Real-Time Reporting Admin</td>

          </tr>
        </tbody>
      </table>

1. From the App Launcher, find and select **RTR Report Configurations**.
2. Click **New**.
3. Enter a name for the configuration.
4. To create a report dimension, select one of these options.
    - Report Product dimension
    - Report Promotion dimension
    - Report Tactic dimension
    - Report Payment dimension
5. Select the sales organization that the report is created for.
6. Save your changes.
7. Enter a JSON configuration, and then click **Save**.
    
    The system validates the configuration. The configuration is synced with the CG Processing Service before it’s saved.

- **[JSON for Report Dimension](https://help.salesforce.com/s/articleView?id=ind.tpm_rtr_concept_dimension_prod.htm&release=264.0.0&type=5)**  
    You can define dimensions for a report, and each of these dimensions has a set of attributes. You can define each dimension only one time in a sales organization.