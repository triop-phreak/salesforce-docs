---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 010904a86f554c6b6f8ea5eb5dcae28b43795b24053d6db17fb1815f46416da1
title: ConnectApi.CdpIdentityResolutionOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cdp_identity_resolution_output.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_identity_resolution_output.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 132a52ed4fd7498bda03b6660e466afd61e501a5eb862ff0a77b40b8005e8723
description: Identity resolution ruleset.
---
# ConnectApi.CdpIdentityResolutionOutput

Identity resolution ruleset.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d863045e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d863045e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d863045e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d863045e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d863045e27" data-title="Property Name"><samp class="codeph apex_code">anonymousUnified​Profiles</samp></td>
              <td class="entry" headers="d863045e29" data-title="Type">Long</td>
              <td class="entry" headers="d863045e31" data-title="Description"><span class="ph" id="anonymousUnifiedProfiles"><a name="anonymousUnifiedProfiles"><!-- --></a>Count of anonymous unified profiles created by running the
                  identity resolution ruleset.</span></td>
              <td class="entry" headers="d863045e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d863045e27" data-title="Property Name"><samp class="codeph apex_code">configurationType</samp></td>
              <td class="entry" headers="d863045e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CdpIdentityResolutionConfigurationType"><samp class="codeph apex_code">ConnectApi.​CdpIdentityResolution​ConfigurationType</samp></a></td>
              <td class="entry" headers="d863045e31" data-title="Description">Source object for an identity resolution ruleset. Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph ">Account</samp></li>

                  <li class="li"><samp class="codeph ">Individual</samp></li>

                </ul>
              </td>
              <td class="entry" headers="d863045e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d863045e27" data-title="Property Name"><samp class="codeph apex_code">consolidationRate</samp></td>
              <td class="entry" headers="d863045e29" data-title="Type">Double</td>
              <td class="entry" headers="d863045e31" data-title="Description"><span class="ph" id="consolidationRate"><a name="consolidationRate"><!-- --></a>Consolidation rate resulting from the run of an identity
                  resolution ruleset.</span></td>
              <td class="entry" headers="d863045e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d863045e27" data-title="Property Name"><samp class="codeph apex_code">dataSpaceName</samp></td>
              <td class="entry" headers="d863045e29" data-title="Type">String</td>
              <td class="entry" headers="d863045e31" data-title="Description"><span class="ph" id="dataSpaceName"><a name="dataSpaceName"><!-- --></a>Data space used as source data for an identity resolution
                  ruleset.</span></td>
              <td class="entry" headers="d863045e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d863045e27" data-title="Property Name"><samp class="codeph apex_code">description</samp></td>
              <td class="entry" headers="d863045e29" data-title="Type">String</td>
              <td class="entry" headers="d863045e31" data-title="Description"><span class="ph" id="description"><a name="description"><!-- --></a>Description of the identity resolution ruleset.</span></td>
              <td class="entry" headers="d863045e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d863045e27" data-title="Property Name"><samp class="codeph apex_code">doesRun​Automatically</samp></td>
              <td class="entry" headers="d863045e29" data-title="Type">Boolean</td>
              <td class="entry" headers="d863045e31" data-title="Description">Specifies whether automatic job run scheduling is enabled for the ruleset (<samp class="codeph nolang">true</samp>) or not (<samp class="codeph nolang">false</samp>). If unspecified, defaults to <samp class="codeph nolang">false</samp>.</td>
              <td class="entry" headers="d863045e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d863045e27" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>
              <td class="entry" headers="d863045e29" data-title="Type">String</td>
              <td class="entry" headers="d863045e31" data-title="Description"><span class="ph" id="id"><a name="id"><!-- --></a>Identity resolution ruleset's ID. This is not the identity resolution's extended
                  ruleset ID (<samp class="codeph nolang">rulesetId</samp>).</span></td>
              <td class="entry" headers="d863045e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d863045e27" data-title="Property Name"><samp class="codeph apex_code">knownUnified​Profiles</samp></td>
              <td class="entry" headers="d863045e29" data-title="Type">Long</td>
              <td class="entry" headers="d863045e31" data-title="Description"><span class="ph" id="knownUnifiedProfiles"><a name="knownUnifiedProfiles"><!-- --></a>Count of known unified profiles created by running the identity
                  resolution ruleset.</span></td>
              <td class="entry" headers="d863045e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d863045e27" data-title="Property Name"><samp class="codeph apex_code">label</samp></td>
              <td class="entry" headers="d863045e29" data-title="Type">String</td>
              <td class="entry" headers="d863045e31" data-title="Description"><span class="ph" id="label"><a name="label"><!-- --></a>User friendly name of the identity resolution ruleset.</span></td>
              <td class="entry" headers="d863045e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d863045e27" data-title="Property Name"><samp class="codeph apex_code">lastJobCompleted</samp></td>
              <td class="entry" headers="d863045e29" data-title="Type">Datetime</td>
              <td class="entry" headers="d863045e31" data-title="Description"><span class="ph" id="lastJobCompleted"><a name="lastJobCompleted"><!-- --></a>Date and time the last job completed.</span></td>
              <td class="entry" headers="d863045e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d863045e27" data-title="Property Name"><samp class="codeph apex_code">lastJobStatus</samp></td>
              <td class="entry" headers="d863045e29" data-title="Type">String</td>
              <td class="entry" headers="d863045e31" data-title="Description">
                <span class="ph" id="lastJobStatus"><a name="lastJobStatus"><!-- --></a>Last job's status. Possible values are:</span>
                <ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">SUCCESS</samp></li>

                  <li class="li"><samp class="codeph nolang">IN_PROGRESS</samp></li>

                  <li class="li"><samp class="codeph nolang">FAIL</samp></li>

                  <li class="li"><samp class="codeph nolang">SCHEDULED</samp></li>

                  <li class="li"><samp class="codeph nolang">SKIPPED</samp></li>

                </ul>
              </td>
              <td class="entry" headers="d863045e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d863045e27" data-title="Property Name"><samp class="codeph apex_code">matchRules</samp></td>
              <td class="entry" headers="d863045e29" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_identity_resolution_match_rule_outpu.htm" title="Identity resolution ruleset’s match rule."><samp class="codeph apex_code">ConnectApi.​CdpIdentityResolution​MatchRuleOutput</samp></a>&gt;
              </td>
              <td class="entry" headers="d863045e31" data-title="Description"><span class="ph" id="matchRules"><a name="matchRules"><!-- --></a>List of match rules.</span></td>
              <td class="entry" headers="d863045e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d863045e27" data-title="Property Name"><samp class="codeph apex_code">matchedSource​Profiles</samp></td>
              <td class="entry" headers="d863045e29" data-title="Type">Long</td>
              <td class="entry" headers="d863045e31" data-title="Description"><span class="ph" id="matchedSourceProfiles"><a name="matchedSourceProfiles"><!-- --></a>Count of matched source profiles identified by running the
                  identity resolution ruleset.</span></td>
              <td class="entry" headers="d863045e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d863045e27" data-title="Property Name"><samp class="codeph apex_code">objectApiName</samp></td>
              <td class="entry" headers="d863045e29" data-title="Type">String</td>
              <td class="entry" headers="d863045e31" data-title="Description"><span class="ph" id="objectApiName"><a name="objectApiName"><!-- --></a>Object name of the identity resolution ruleset.</span></td>
              <td class="entry" headers="d863045e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d863045e27" data-title="Property Name"><samp class="codeph apex_code">reconciliationRules</samp></td>
              <td class="entry" headers="d863045e29" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_identity_resolution_reconciliation_rule_outpu.htm" title="Identity resolution ruleset’s reconciliation rule for an object."><samp class="codeph apex_code">ConnectApi.​CdpIdentityResolution​ReconciliationRuleOutput</samp></a>&gt;
              </td>
              <td class="entry" headers="d863045e31" data-title="Description"><span class="ph" id="reconciliationRules"><a name="reconciliationRules"><!-- --></a>List of reconciliation rules.</span></td>
              <td class="entry" headers="d863045e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d863045e27" data-title="Property Name"><samp class="codeph apex_code">rulesetId</samp></td>
              <td class="entry" headers="d863045e29" data-title="Type">String</td>
              <td class="entry" headers="d863045e31" data-title="Description"><span class="ph" id="rulesetId"><a name="rulesetId"><!-- --></a>Extension ID of a ruleset. The ruleset ID must be unique and no longer
                  than 4 characters. This ID is not the identifying ID for the ruleset.</span></td>
              <td class="entry" headers="d863045e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d863045e27" data-title="Property Name"><samp class="codeph apex_code">rulesetStatus</samp></td>
              <td class="entry" headers="d863045e29" data-title="Type">String</td>
              <td class="entry" headers="d863045e31" data-title="Description">
                <span class="ph" id="rulesetStatus"><a name="rulesetStatus"><!-- --></a>Status of a ruleset job. Possible values are:</span>
                <ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">NEW</samp></li>

                  <li class="li"><samp class="codeph nolang">PUBLISHING</samp></li>

                  <li class="li"><samp class="codeph nolang">PUBLISHED</samp></li>

                  <li class="li"><samp class="codeph nolang">ERROR</samp></li>

                  <li class="li"><samp class="codeph nolang">DELETING</samp></li>

                  <li class="li"><samp class="codeph nolang">DELETE_FAILED</samp></li>

                </ul>
              </td>
              <td class="entry" headers="d863045e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d863045e27" data-title="Property Name"><samp class="codeph apex_code">sourceProfiles</samp></td>
              <td class="entry" headers="d863045e29" data-title="Type">Long</td>
              <td class="entry" headers="d863045e31" data-title="Description"><span class="ph" id="sourceProfiles"><a name="sourceProfiles"><!-- --></a>Count of source profiles that were processed by a ruleset
                  job.</span></td>
              <td class="entry" headers="d863045e33" data-title="Available Version">57.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d863045e27" data-title="Property Name"><samp class="codeph apex_code">totalUnifiedProfiles</samp></td>
              <td class="entry" headers="d863045e29" data-title="Type">Long</td>
              <td class="entry" headers="d863045e31" data-title="Description"><span class="ph" id="totalUnifiedProfiles"><a name="totalUnifiedProfiles"><!-- --></a>Count of unified profiles created by running the identity
                  resolution ruleset.</span></td>
              <td class="entry" headers="d863045e33" data-title="Available Version">57.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.CdpIdentityResolutionsOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_identity_resolutions_output.htm "Identity resolution rulesets.")