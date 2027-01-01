---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 09fb3a8f4b3b824fdb0ae45d1a21e5ff29f06860c1c2ab656053e4de1a7b5af0
title: ConnectApi.CdpIdentityResolutionReconciliationFieldRuleOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cdp_identity_resolution_reconciliation_field_rule_outpu.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_identity_resolution_reconciliation_field_rule_outpu.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: b5bd701fb6121d53f7a06d4738bb5ac0664755318c6d7a19cc738c7d777b94b9
description: Identity resolution ruleset's reconciliation rule for a field.
---
# ConnectApi.CdpIdentityResolutionReconciliationFieldRuleOutput

Identity resolution ruleset's reconciliation rule for a field.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d865139e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d865139e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d865139e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d865139e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d865139e27" data-title="Property Name"><samp class="codeph apex_code">fieldName</samp></td>
              <td class="entry" headers="d865139e29" data-title="Type">String</td>
              <td class="entry" headers="d865139e31" data-title="Description">The field that this reconciliation rule applies to.</td>
              <td class="entry" headers="d865139e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d865139e27" data-title="Property Name"><samp class="codeph apex_code">ruleType</samp></td>
              <td class="entry" headers="d865139e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CdpIdentityResolutionReconciliationRuleType"><samp class="codeph apex_code">ConnectApi.​CdpIdentityResolution​ReconciliationRuleType</samp></a></td>
              <td class="entry" headers="d865139e31" data-title="Description">Default reconciliation rule applied to fields in the object the reconciliation rule applies to. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">LastUpdated</samp></li>
                  <li class="li"><samp class="codeph apex_code">MostFrequent</samp></li>
                  <li class="li"><samp class="codeph apex_code">SourceSequence</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d865139e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d865139e27" data-title="Property Name"><samp class="codeph apex_code">shouldIgnore​EmptyValue</samp></td>
              <td class="entry" headers="d865139e29" data-title="Type">Boolean</td>
              <td class="entry" headers="d865139e31" data-title="Description">Specifies whether to ignore an empty value (<samp class="codeph apex_code"><span class="keyword">true</span></samp>) or not (<samp class="codeph apex_code"><span class="keyword">false</span></samp>).</td>
              <td class="entry" headers="d865139e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d865139e27" data-title="Property Name"><samp class="codeph apex_code">sources</samp></td>
              <td class="entry" headers="d865139e29" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_identity_resolution_reconciliation_source_outpu.htm" title="Source for an identity resolution default reconciliation rule or field-specific rule using the SourceSequence match method."><samp class="codeph apex_code">ConnectApi.​CdpIdentityResolution​ReconciliationSourceOutput</samp></a>&gt;
              </td>
              <td class="entry" headers="d865139e31" data-title="Description">If <samp class="codeph apex_code">ruleType</samp> is <samp class="codeph apex_code">SourceSequence</samp>, a prioritized list of data sources.</td>
              <td class="entry" headers="d865139e33" data-title="Available Version">57.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.CdpIdentityResolutionReconciliationRuleOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_identity_resolution_reconciliation_rule_outpu.htm "Identity resolution ruleset’s reconciliation rule for an object.")