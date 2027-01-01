---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: d8a9e2f1863e33f860a22c33c141b02a50c7b31d89ce68a1ab91b32fc8e50284
title: PremisesInterface
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/v_dev_t_premisesinterface_655818.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.v_dev_t_premisesinterface_655818.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: a2d8816f7d248e0d0dc677e3fb4fad5bc8372a899214ed352069ac9805d82849
description: Return a list of premises for an account.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# PremisesInterface

Return a list of premises for an account.

**Type**

Strongly typed

**Triggered When**

The PremisesInterface is triggered when the Vlocity Cart or review cart loads.

**Called In**

The PremisesInterface is called in the initializeData method of LineItemManagementController. The call uses the account ID for the opportunity, order, or quote.

**Signature**

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col>
        <col>
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d394567e74">
            <p style="margin-bottom:0;">Access</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d394567e80">
            <p style="margin-bottom:0;">Signature</p>
          </th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Access" class="slds-cell-wrap" style="vertical-align:top;" headers="d394567e74 ">
            <p style="margin-bottom:0;">global</p>
          </td>

          <td data-label="Signature" class="slds-cell-wrap" style="vertical-align:top;" headers="d394567e80 ">
            <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="nolang">List getPremises(Id AccountId)</code></pre>
          </td>

        </tr>
      </tbody>
    </table>

**Default Implementation**

The DefaultPremisesImplementationDefaultPremisesImplementation returns a list of premises for an account. The default limit is 1,000.

**Other Implementations**

None

**Input Parameters**

accountId

Required

Type: Id

ID of the account for which to return the premises, for example, `Id`

**Output Parameters**

Premises\_\_c

Type: List

List of premises for the account ID, for example, `List<Premises__c>`

**Sample Implementation**

![Note](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-ind-comms_media_energy_managed-264-0-0-production-enus/faea6f9b-932d-4939-86b1-09e13bd40a74/images/icon_note.png)

Note

The following code does not include a namespace. You must change any referenced package component to use the appropriate namespace.

```
global with sharing class SamplePremisesImplementation implements GlobalInterfaces.PremisesInterface
{
   global List<Premises__c> getPremises(Id accountId)
   {
      List<Premises__c> allPremises;
      allPremises = [SELECT
         Id,
         Name
      FROM
         Premises__c];
      return allPremises;
   }
}
```