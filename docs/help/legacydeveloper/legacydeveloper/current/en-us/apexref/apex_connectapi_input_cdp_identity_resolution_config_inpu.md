---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 72d9e792aeb42fdc8f7a9b5ebfe1fe02e5f8a4d1654b91f3a587cdd04a303635
title: ConnectApi.CdpIdentityResolutionConfigInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_cdp_identity_resolution_config_inpu.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_identity_resolution_config_inpu.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: d6012e2e88a5c92da818d520f91a3289a618f4e6ad793628a8c5964bf56ca1d1
description: Input representation for creating an identity resolution ruleset.
---
# ConnectApi.CdpIdentityResolutionConfigInput

Input representation for creating an identity resolution ruleset.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d586265e27">Property</th>

              <th class="featureTableHeader vertical-align-top " id="d586265e30">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d586265e33">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d586265e36">Required or Optional</th>

              <th class="featureTableHeader vertical-align-top " id="d586265e39">Available Version</th>

            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d586265e27 d586265e39" data-title="Property"><samp class="codeph apex_code">configurationType</samp></td>

              <td class="entry" headers="d586265e30" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CdpIdentityResolutionConfigurationType"><samp class="codeph apex_code">ConnectApi.​CdpIdentityResolution​ConfigurationType</samp></a></td>

              <td class="entry" headers="d586265e33" data-title="Description">Source object for an identity resolution ruleset. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph ">Account</samp></li>
                  <li class="li"><samp class="codeph ">Individual</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d586265e36" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d586265e27 d586265e39" data-title="Property">57.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d586265e27 d586265e39" data-title="Property"><samp class="codeph apex_code">description</samp></td>

              <td class="entry" headers="d586265e30" data-title="Type">String</td>

              <td class="entry" headers="d586265e33" data-title="Description"><span class="ph" id="description"><a name="description"><!-- --></a>Description of the identity resolution
                  ruleset.</span></td>

              <td class="entry" headers="d586265e36" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d586265e27 d586265e39" data-title="Property">57.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d586265e27 d586265e39" data-title="Property"><samp class="codeph apex_code">doesRun​Automatically</samp></td>

              <td class="entry" headers="d586265e30" data-title="Type">Boolean</td>

              <td class="entry" headers="d586265e33" data-title="Description"><span class="ph" id="doesRunAutomatically"><a name="doesRunAutomatically"><!-- --></a>Specifies whether automatic job run scheduling is
                  enabled for the ruleset (<samp class="codeph nolang">true</samp>) or not
                  (<samp class="codeph nolang">false</samp>). If unspecified, defaults to
                  <samp class="codeph nolang">false</samp>.</span></td>

              <td class="entry" headers="d586265e36" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d586265e27 d586265e39" data-title="Property">57.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d586265e27 d586265e39" data-title="Property"><samp class="codeph apex_code">label</samp></td>

              <td class="entry" headers="d586265e30" data-title="Type">String</td>

              <td class="entry" headers="d586265e33" data-title="Description"><span class="ph" id="label"><a name="label"><!-- --></a>User friendly name of the identity resolution
                  ruleset.</span></td>

              <td class="entry" headers="d586265e36" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d586265e27 d586265e39" data-title="Property">57.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d586265e27 d586265e39" data-title="Property"><samp class="codeph apex_code">matchRules</samp></td>

              <td class="entry" headers="d586265e30" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_identity_resolution_match_rul.htm" title="Input representation for an identity resolution ruleset’s match rule."><samp class="codeph apex_code">ConnectApi.​CdpIdentityResolution​MatchRule</samp></a>&gt;
              </td>

              <td class="entry" headers="d586265e33" data-title="Description"><span class="ph" id="matchRulesList"><a name="matchRulesList"><!-- --></a>List of match rules for the identity resolution
                  ruleset.</span></td>

              <td class="entry" headers="d586265e36" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d586265e27 d586265e39" data-title="Property">57.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d586265e27 d586265e39" data-title="Property"><samp class="codeph apex_code">reconciliationRules</samp></td>

              <td class="entry" headers="d586265e30" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_identity_resolution_reconciliation_rul.htm" title="Input representation for an identity resolution ruleset's default reconciliation rule for an object."><samp class="codeph apex_code">ConnectApi.​CdpIdentityResolution​ReconciliationRule</samp></a>&gt;
              </td>

              <td class="entry" headers="d586265e33" data-title="Description"><span class="ph" id="reconciliationRulesList"><a name="reconciliationRulesList"><!-- --></a>List of reconciliation rules for the identity
                  resolution ruleset.</span></td>

              <td class="entry" headers="d586265e36" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d586265e27 d586265e39" data-title="Property">57.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d586265e27 d586265e39" data-title="Property"><samp class="codeph apex_code">rulesetId</samp></td>

              <td class="entry" headers="d586265e30" data-title="Type">String</td>

              <td class="entry" headers="d586265e33" data-title="Description"><span class="ph" id="rulesetId"><a name="rulesetId"><!-- --></a>Extended ID of the ruleset used to differentiate between
                  rulesets created for comparison. The ruleset ID must be unique and can't be longer
                  than 4 characters.</span></td>

              <td class="entry" headers="d586265e36" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d586265e27 d586265e39" data-title="Property">57.0</td>

            </tr>

          </tbody>
        </table>