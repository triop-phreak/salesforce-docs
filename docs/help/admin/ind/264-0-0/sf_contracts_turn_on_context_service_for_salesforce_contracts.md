---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: c225425030c0009e46c19767ee0e436dbf32414a1b879df7477de3b3c05d3e61
title: Enable Context Service for Salesforce Contracts
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/sf_contracts_turn_on_context_service_for_salesforce_contracts.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.sf_contracts_turn_on_context_service_for_salesforce_contracts.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 65cbe7b2133909895c357ba967641fb87fd2c4ca22672b7cdcc8fc1e0e783dab
description: Turn on Context Service for Salesforce Contracts to switch the create and update contract APIs from the XML field mapping framework to the Context Service framework.
products:
  - Salesforce Contracts
  - Cross Cloud
release: "264"
---
# Enable Context Service for Salesforce Contracts

Turn on Context Service for Salesforce Contracts to switch the create and update contract APIs from the XML field mapping framework to the Context Service framework.

Prerequisites:

- Turn on Context Service.
- Turn on Salesforce Contracts.
- The org must have the Salesforce Contracts permission set license. It includes the Context Service user permissions.
- The org must have the Context Service Access platform license provisioned.

| REQUIRED EDITIONS |
| --- |
| Available in: Lightning Experience |
| Available in: **Enterprise**, **Unlimited**, **Professional**, and **Developer** Editions |

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72423e78">USER PERMISSIONS NEEDED</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d72423e80">&nbsp;</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="USER PERMISSIONS NEEDED" class="slds-cell-wrap" style="vertical-align:top;" headers="d72423e78 ">To enable Context Service for Salesforce Contracts:</td>
            <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d72423e80 ">
              <p style="margin-bottom:0;">CLM Admin User</p>
            </td>
          </tr>
        </tbody>
      </table>

1. From Setup, in the Quick Find box, enter Contract Lifecycle Management, and then select **General Settings**.
2. Turn on Context Service for Salesforce Contracts.
    
    This loads the out-of-the-box context definition named ContractsContextDefinition for Salesforce Contracts under Context Definitions. The Context Use Case Mapping setup page under Contract Lifecycle Management becomes available. The context use case mapping includes the corresponding seeded hydration and persistence mapping data for Opportunity, Order, and Quote (if your org has Quote enabled).

**See Also**

[Personas and Permission Set Licenses for Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_permission_set_licenses_for_salesforce_contracts_.htm&release=264.0.0&type=5 "Permission set licenses give users incremental access to features that aren't included in their user licenses. Users can be assigned any number of permission set licenses. Personas define what different types of users can do in Salesforce Contracts. Each persona is mapped to specific responsibilities and permission sets that determine the level of access a user has.")

[Permissions for Context Service Users](https://help.salesforce.com/s/articleView?id=ind.context_service_permissions.htm&type=5&language=en_US)

[Turn On Context Service](https://help.salesforce.com/s/articleView?id=ind.context_service_turn_on_context_service.htm&type=5&language=en_US)

[Enable Salesforce Contracts](https://help.salesforce.com/s/articleView?id=ind.sf_contracts_turn_on_salesforce_contracts.htm&release=264.0.0&type=5 "Grant users access to create and manage contracts by using Salesforce Contracts.")