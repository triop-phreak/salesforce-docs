---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b4d2efc654f03fd1555bcc4c937e58edde0527543fdb14388a8e603e2eb5a01a
title: Fix Duplicate and Empty Attributes in EPC
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/comms_t_fix_duplicate_and_empty_attributes_in_epc_173094.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.comms_t_fix_duplicate_and_empty_attributes_in_epc_173094.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: fe3f4cdb29c0c40ee32ad8b0f757454162776d4d94f854efd046cddbf167c01f
description: You can see empty attributes if you create an attribute for the Product2 object type and delete it. This deletion can create an empty attribute assignment under a child object type of Product2. Duplicate attributes can occasionally occur. You can run the following scripts to resolve these issues.
products:
  - Communications
  - Media
  - Energy and Utilities
release: "264"
---
# Fix Duplicate and Empty Attributes in EPC

You can see empty attributes if you create an attribute for the Product2 object type and delete it. This deletion can create an empty attribute assignment under a child object type of Product2. Duplicate attributes can occasionally occur. You can run the following scripts to resolve these issues.

1. From **Setup**, click **Developer Console**.
2. From the **Debug** menu, click **Open Execute Anonymous Window**.
3. Enter the appropriate code, and click **Execute**. <table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
          <thead class="slds-text-title_caps ">
            <tr><th style="vertical-align:bottom;text-align:left;" id="d26617e56-option">Issue</th>

            <th style="vertical-align:bottom;text-align:left;" id="d26617e56-desc">Resolution</th>
          </tr></thead>
          <tbody><tr class="">
            <th style="vertical-align:top;" headers="d26617e56-option" id="d26617e69">Empty attributes</th>

            <td style="vertical-align:top;" headers="d26617e56-desc d26617e69">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-java">List&lt;vlocity_cmt__ObjectFieldAttribute__c&gt; ofaList = [SELECT Id FROM vlocity_cmt__ObjectFieldAttribute__c WHERE vlocity_cmt__AttributeId__c = null AND vlocity_cmt__FieldApiName__c = null];
delete ofaList;</code></pre>
            </td>

          </tr>
          <tr class="">
            <th style="vertical-align:top;" headers="d26617e56-option" id="d26617e81">Duplicate attributes</th>

            <td style="vertical-align:top;" headers="d26617e56-desc d26617e81">
              <pre class="line-numbers slds-box slds-box_x-small slds-theme_shade slds-m-top_medium slds-m-bottom_medium slds-scrollable_x"><code class="language-java">List&lt;vlocity_cmt__ObjectFieldAttribute__c&gt; ofaList = [SELECT Id,vlocity_cmt__AttributeId__c FROM vlocity_cmt__ObjectFieldAttribute__c WHERE vlocity_cmt__ObjectClassId__c = 'a214x0000000BzQAAU' AND vlocity_cmt__SubClassId__c = null];
Set&lt;Id&gt; attrIdSet = new Set&lt;Id&gt;();
List&lt;vlocity_cmt__ObjectFieldAttribute__c&gt; ofaListToDelete = new List&lt;vlocity_cmt__ObjectFieldAttribute__c&gt;();
for(vlocity_cmt__ObjectFieldAttribute__c ofa:ofaList)
{
    if(attrIdSet.Contains(ofa.vlocity_cmt__AttributeId__c))
    {
    	ofaListToDelete.add(ofa);
    }
    attrIdSet.add(ofa.vlocity_cmt__AttributeId__c);
}
delete ofaListToDelete;</code></pre>
            </td>

          </tr>
        </tbody></table>