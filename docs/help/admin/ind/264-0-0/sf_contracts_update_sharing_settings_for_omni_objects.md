---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 82d4b7756d5d8fc695764bacacdd6c69f526b2720c604410426312943bc4cc26
title: Update Sharing Settings for Omni Objects in Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_update_sharing_settings_for_omni_objects.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_update_sharing_settings_for_omni_objects.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b56f29de700f6b06474b1f06722746e6b0e5f4b45f40e88bd4c43c1693ed64c7
description: To make the Omni object records created by a user accessible to all the users within an org, you need to update the sharing settings.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Update Sharing Settings for Omni Objects in Salesforce Contracts

To make the Omni object records created by a user accessible to all the users within an org, you need to update the sharing settings.

1. From Setup, in the Quick Find box, enter sharing.
2. Click **Sharing Settings**.
3. Click **Edit**.
4. Provide access to these Omni objects:
    
      
    | Object | Default Internal Access | Default External Access (if needed) |
    | --- | --- | --- |
    | Omni DataPack | Public Read Only | Private |
    | Omni Data Transformation | Public Read Only | Private |
    | Omni Process | Public Read Only | Private |
    | Omni Process Transient Data | Public Read Only | Private |
5. Save your changes.
6. To allow external users to access the specific records, define the sharing criteria.
    1. Access the object that you want to modify.
    2. To create criteria-based sharing rules. See [Create Criteria-Based Sharing Rules](https://help.salesforce.com/s/articleView?id=platform.security_sharing_rules_criteria.htm&type=5&language=en_US).
    3. For the rule type, select **Based on criteria**, and set these values.
        
        <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
                <thead class="slds-text-title_caps ">
                  <tr><th class="slds-cell-wrap" scope="col" id="d54216e184">Setting</th>
                  <th class="slds-cell-wrap" scope="col" id="d54216e187">Value</th>
                </tr></thead>
                <tbody><tr class="">
                  <td class="slds-cell-wrap" data-label="Setting" headers="d54216e184">Field</td>
                  <td class="slds-cell-wrap" data-label="Value" headers="d54216e187">Created By ID</td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Setting" headers="d54216e184">Operator</td>
                  <td class="slds-cell-wrap" data-label="Value" headers="d54216e187">Start With</td>
                </tr>
                <tr class="">
                  <td class="slds-cell-wrap" data-label="Setting" headers="d54216e184">Value</td>
                  <td class="slds-cell-wrap" data-label="Value" headers="d54216e187">005<p>The 005 prefix identifies user IDs. This criterion grants access to
                      records created by users with this ID.</p>
                  </td>
                </tr>
              </tbody></table>
    4. Save your changes.