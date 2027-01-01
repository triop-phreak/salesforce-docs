---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 9ca4cdae507418c27e5c659762efa33dcdb8cedf001b99b4698d645ed5f4f988
title: ConnectApi.CdpIdentityResolutionReconciliationRuleOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cdp_identity_resolution_reconciliation_rule_outpu.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_identity_resolution_reconciliation_rule_outpu.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: ac8061690146587df35217dae6f32b3a97cc123bbd75e757102d8308bdc05162
description: Identity resolution ruleset’s reconciliation rule for an object.
---
# ConnectApi.CdpIdentityResolutionReconciliationRuleOutput

Identity resolution ruleset’s reconciliation rule for an object.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d865718e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d865718e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d865718e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d865718e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d865718e27" data-title="Property Name"><samp class="codeph apex_code">entityName</samp></td>
              <td class="entry" headers="d865718e29" data-title="Type">String</td>
              <td class="entry" headers="d865718e31" data-title="Description">API name of the Data Model Object the reconciliation rule applies to.</td>
              <td class="entry" headers="d865718e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d865718e27" data-title="Property Name"><samp class="codeph apex_code">fields</samp></td>
              <td class="entry" headers="d865718e29" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_identity_resolution_reconciliation_field_rule_outpu.htm#apex_connectapi_output_cdp_identity_resolution_reconciliation_field_rule_outpu" title="Identity resolution ruleset's reconciliation rule for a field."><samp class="codeph apex_code">ConnectApi.CdpIdentityResolutionReconciliationFieldRuleOutput</samp></a>&gt;
              </td>
              <td class="entry" headers="d865718e31" data-title="Description">Field-specific reconciliation rules that override this default rule for the specified field.</td>
              <td class="entry" headers="d865718e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d865718e27" data-title="Property Name"><samp class="codeph apex_code">linkDmoName</samp></td>
              <td class="entry" headers="d865718e29" data-title="Type">String</td>
              <td class="entry" headers="d865718e31" data-title="Description"><span class="ph" id="linkDmoName"><a name="linkDmoName"><!-- --></a>API name of the unified link object created by the identity resolution
                  process.</span></td>
              <td class="entry" headers="d865718e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d865718e27" data-title="Property Name"><samp class="codeph apex_code">ruleType</samp></td>
              <td class="entry" headers="d865718e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CdpIdentityResolutionReconciliationRuleType"><samp class="codeph apex_code">ConnectApi.CdpIdentityResolutionReconciliationRuleType</samp></a></td>
              <td class="entry" headers="d865718e31" data-title="Description">Default reconciliation rule applied to fields in the object the reconciliation rule applies to. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">LastUpdated</samp></li>
                  <li class="li"><samp class="codeph apex_code">MostFrequent</samp></li>
                  <li class="li"><samp class="codeph apex_code">SourceSequence</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d865718e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d865718e27" data-title="Property Name"><samp class="codeph apex_code">shouldIgnore​EmptyValue</samp></td>
              <td class="entry" headers="d865718e29" data-title="Type">Boolean</td>
              <td class="entry" headers="d865718e31" data-title="Description">Specifies whether to ignore an empty value (<samp class="codeph apex_code"><span class="keyword">true</span></samp>) or not (<samp class="codeph apex_code"><span class="keyword">false</span></samp>).</td>
              <td class="entry" headers="d865718e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d865718e27" data-title="Property Name"><samp class="codeph apex_code">sources</samp></td>
              <td class="entry" headers="d865718e29" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_identity_resolution_reconciliation_source_outpu.htm#apex_connectapi_output_cdp_identity_resolution_reconciliation_source_outpu" title="Source for an identity resolution default reconciliation rule or field-specific rule using the SourceSequence match method."><samp class="codeph apex_code">ConnectApi.CdpIdentityResolutionReconciliationSourceOutput</samp></a>&gt;
              </td>
              <td class="entry" headers="d865718e31" data-title="Description">If <samp class="codeph apex_code">ruleType</samp> is <samp class="codeph apex_code">SourceSequence</samp>, a list of data sources in priority order.</td>
              <td class="entry" headers="d865718e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d865718e27" data-title="Property Name"><samp class="codeph apex_code">unifiedDmoName</samp></td>
              <td class="entry" headers="d865718e29" data-title="Type">String</td>
              <td class="entry" headers="d865718e31" data-title="Description"><span class="ph" id="unifiedDmoName"><a name="unifiedDmoName"><!-- --></a>API name of the unified data model object created by the identity
                  resolution process.</span></td>
              <td class="entry" headers="d865718e33" data-title="Available Version">57.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.CdpIdentityResolutionOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_identity_resolution_output.htm "Identity resolution ruleset.")