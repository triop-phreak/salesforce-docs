---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bfbf616fec1de9f1a8f2937947c35be741f5fe3493d4143dfcf831d7cd028f16
title: Enable Data 360 in a Scratch Org
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_data_cloud_scratch_org_enable.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_data_cloud_scratch_org_enable.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 5a2ba10e61a77071ea3c10126d5d2667158e47f8f679176bb98ad73281f63a79
description: Create a scratch org to use Data 360 so that you can develop and test Data 360 configurations alongside CRM customizations in an isolated environment. A scratch org is a temporary, source-driven Salesforce environment tailored for developing and testing specific features. Use it to build and validate your configurations without affecting your production org or sandboxes.
products:
  - Data 360
release: "264"
---
# Enable Data 360 in a Scratch Org

Create a scratch org to use Data 360 so that you can develop and test Data 360 configurations alongside CRM customizations in an isolated environment. A scratch org is a temporary, source-driven Salesforce environment tailored for developing and testing specific features. Use it to build and validate your configurations without affecting your production org or sandboxes.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>All Editions</strong> supported by Data 360. See <a href="https://help.salesforce.com/s/articleView?id=data.c360_a_dc_editions.htm&amp;release=264.0.0&amp;type=5" title="Data 360 is available in several supported Salesforce editions. Some Data 360 features also require additional licenses.">Data 360 edition availability</a>.</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small permission">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="colgroup" class="slds-cell-wrap" colspan="2" style="text-align:left;vertical-align:top;" id="d157627e69">User Permission Set
              Needed</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="User Permission Set Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d157627e69 ">To create a scratch org with Data 360:</td>

            <td class="slds-cell-wrap" style="vertical-align:top;" headers="d157627e69 ">
              <p>Permission set: </p>
              <ul>
                <li>Data Cloud Architect</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Before you begin, confirm that Dev Hub is enabled in your production org. See [Enable Dev Hub Features in Your Org](https://developer.salesforce.com/docs/atlas.en-us.pkg2_dev.meta/pkg2_dev/dev_hub_intro.htm).

1. In your Salesforce DX project, create a scratch org definition file, such as `config/project-scratch-def.json`.
2. Add the Data 360 feature that corresponds to the Data 360 license in your Dev Hub.
    
    Use one of these feature values:
    
    - `CustomerDataPlatformLite`
    - `CustomerDataPlatform`
    
    Specify only one Data 360 feature. For example:
    
    ```json
    
    {
         "orgName": "Data 360 Scratch Org",
         "edition": "Developer",
         "features": ["CustomerDataPlatform"],
         "settings": {
         "customerDataPlatformSettings": {                                       
         "enableCustomerDataPlatform": true
         }
       }
    }
    ```
3. Create the scratch org.
    
    ```bourne
    sf org create scratch --target-dev-hub MyHub --definition-file config/project-scratch-def.json --alias data-360-scratch
    ```
4. Open the scratch org.
    
    ```bourne
    sf org open --target-org data-360-scratch
    ```
5. In Setup in the scratch org, search for **Data Cloud Setup** to confirm that Salesforce completed provisioning.
    
    If Data Cloud Setup doesn't appear, wait a few minutes and refresh the page. Data 360 provisioning can continue after it finishes creating the scratch org.

#### See Also

- [_Salesforce Developer Help_: Scratch Orgs](https://developer.salesforce.com/docs/atlas.en-us.sfdx_dev.meta/sfdx_dev/sfdx_dev_scratch_orgs.htm)
- [_Salesforce Developer Help_: org create scratch](https://developer.salesforce.com/docs/platform/salesforce-cli-reference/guide/cli_reference_org_create_scratch.html)
- [_Salesforce Developer Help_: Scratch Orgs and Package Development](https://developer.salesforce.com/docs/platform/pkg2-dev/guide/pd-dev-hub-intro.html)