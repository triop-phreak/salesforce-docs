---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 71043bb2dca4557d7a247fd38168855fe203615985a79e02f547bc0f8ebe73a6
title: ConnectApi.CdpIdentityResolutionReconciliationRule
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_cdp_identity_resolution_reconciliation_rul.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_identity_resolution_reconciliation_rul.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 930e62d2db9dd6f1e7a0325c922cac4418483983a6c9cbb09cfb71e34d11ae44
description: Input representation for an identity resolution ruleset's default reconciliation rule for an object.
---
# ConnectApi.CdpIdentityResolutionReconciliationRule

Input representation for an identity resolution ruleset's default reconciliation rule for an object.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d590534e28">Property</th>

              <th class="featureTableHeader vertical-align-top " id="d590534e31">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d590534e34">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d590534e37">Required or Optional</th>

              <th class="featureTableHeader vertical-align-top " id="d590534e40">Available Version</th>

            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d590534e28 d590534e40" data-title="Property"><samp class="codeph apex_code">entityName</samp></td>
              <td class="entry" headers="d590534e31" data-title="Type">String</td>
              <td class="entry" headers="d590534e34" data-title="Description"><span class="ph" id="entityName"><a name="entityName"><!-- --></a>API name of the Data Model Object the reconciliation rule applies
                  to.</span></td>
              <td class="entry" headers="d590534e37" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d590534e28 d590534e40" data-title="Property">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d590534e28 d590534e40" data-title="Property"><samp class="codeph apex_code">fields</samp></td>
              <td class="entry" headers="d590534e31" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_identity_resolution_reconciliation_field_rul.htm" title="Input representation for an identity resolution ruleset's reconciliation rule for a field."><samp class="codeph apex_code">ConnectApi.​CdpIdentityResolution​ReconciliationField​Rule</samp></a>&gt;
              </td>
              <td class="entry" headers="d590534e34" data-title="Description"><span class="ph" id="fieldsList"><a name="fieldsList"><!-- --></a>Field-specific reconciliation rules that override this default rule for
                  the specified field.</span></td>
              <td class="entry" headers="d590534e37" data-title="Required or Optional">Optional</td>
              <td class="entry" headers="d590534e28 d590534e40" data-title="Property">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d590534e28 d590534e40" data-title="Property"><samp class="codeph apex_code">ruleType</samp></td>
              <td class="entry" headers="d590534e31" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CdpIdentityResolutionReconciliationRuleType"><samp class="codeph apex_code">ConnectApi.​CdpIdentityResolution​ReconciliationRuleType</samp></a></td>
              <td class="entry" headers="d590534e34" data-title="Description">Default reconciliation rule applied to fields in the object the reconciliation rule applies to. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">LastUpdated</samp></li>
                  <li class="li"><samp class="codeph apex_code">MostFrequent</samp></li>
                  <li class="li"><samp class="codeph apex_code">SourceSequence</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d590534e37" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d590534e28 d590534e40" data-title="Property">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d590534e28 d590534e40" data-title="Property"><samp class="codeph apex_code">shouldIgnore​EmptyValue</samp></td>
              <td class="entry" headers="d590534e31" data-title="Type">Boolean</td>
              <td class="entry" headers="d590534e34" data-title="Description"><span class="ph" id="shouldIgnoreEmptyValue"><a name="shouldIgnoreEmptyValue"><!-- --></a>Specifies whether to ignore an empty value (<samp class="codeph apex_code"><span class="keyword">true</span></samp>) or not (<samp class="codeph apex_code"><span class="keyword">false</span></samp>).</span></td>
              <td class="entry" headers="d590534e37" data-title="Required or Optional">Required</td>
              <td class="entry" headers="d590534e28 d590534e40" data-title="Property">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d590534e28 d590534e40" data-title="Property"><samp class="codeph apex_code">sources</samp></td>
              <td class="entry" headers="d590534e31" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_identity_resolution_reconciliation_sourc.htm" title="Input representation for an identity resolution default reconciliation rule or field-specific rule using the SourceSequence match method."><samp class="codeph apex_code">ConnectApi.​CdpIdentityResolution​ReconciliationSource</samp></a>&gt;
              </td>
              <td class="entry" headers="d590534e34" data-title="Description"><span class="ph" id="sourcesList"><a name="sourcesList"><!-- --></a>If <samp class="codeph apex_code">ruleType</samp> is <samp class="codeph apex_code">SourceSequence</samp>, a list of data sources in
                  priority order.</span></td>
              <td class="entry" headers="d590534e37" data-title="Required or Optional">Required if <samp class="codeph apex_code">ruleType</samp> is <samp class="codeph apex_code">SourceSequence</samp>
              </td>
              <td class="entry" headers="d590534e28 d590534e40" data-title="Property">57.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.CdpIdentityResolutionConfigInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_identity_resolution_config_inpu.htm "Input representation for creating an identity resolution ruleset.")
- [ConnectApi.CdpIdentityResolutionConfigPatchInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_identity_resolution_config_patch_inpu.htm "Input representation for updating an identity resolution ruleset.")