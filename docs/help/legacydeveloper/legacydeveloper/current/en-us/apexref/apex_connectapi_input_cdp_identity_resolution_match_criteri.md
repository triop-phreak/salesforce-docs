---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1397051fbfcf726390a0a001a6b9de789edd7a17d46f8db77a37ce6743905801
title: ConnectApi.CdpIdentityResolutionMatchCriterion
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_cdp_identity_resolution_match_criteri.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_identity_resolution_match_criteri.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 6d5868b058224c183b0814c3e5d495c6147c1374950a07430851d8bf016e138b
description: Input representation for an identity resolution ruleset's match rule criterion.
---
# ConnectApi.CdpIdentityResolutionMatchCriterion

Input representation for an identity resolution ruleset's match rule criterion.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d588086e28">Property</th>

              <th class="featureTableHeader vertical-align-top " id="d588086e31">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d588086e34">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d588086e37">Required or Optional</th>

              <th class="featureTableHeader vertical-align-top " id="d588086e40">Available Version</th>

            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d588086e28 d588086e40" data-title="Property"><samp class="codeph nolang">caseSensitiveMatch</samp></td>

              <td class="entry" headers="d588086e31" data-title="Type">Boolean</td>

              <td class="entry" headers="d588086e34" data-title="Description">Specifies whether the criterion match is case sensitive (<samp class="codeph nolang">true</samp>) or not (<samp class="codeph nolang">false</samp>). Available only when matching is based on the <a class="xref" href="https://help.salesforce.com/s/articleView?id=data.c360_a_match_rules.htm&amp;type=5&amp;language=en_US" target="_blank">party identifier</a>.</td>

              <td class="entry" headers="d588086e37" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d588086e28 d588086e40" data-title="Property">58.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d588086e28 d588086e40" data-title="Property"><samp class="codeph apex_code">entityName</samp></td>

              <td class="entry" headers="d588086e31" data-title="Type">String</td>

              <td class="entry" headers="d588086e34" data-title="Description"><span class="ph" id="entityName"><a name="entityName"><!-- --></a>API name of the Data Model Object the match rule applies
                  to.</span></td>

              <td class="entry" headers="d588086e37" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d588086e28 d588086e40" data-title="Property">57.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d588086e28 d588086e40" data-title="Property"><samp class="codeph apex_code">fieldName</samp></td>

              <td class="entry" headers="d588086e31" data-title="Type">String</td>

              <td class="entry" headers="d588086e34" data-title="Description"><span class="ph" id="fieldName"><a name="fieldName"><!-- --></a>Name of the field the criterion applies to.</span></td>

              <td class="entry" headers="d588086e37" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d588086e28 d588086e40" data-title="Property">57.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d588086e28 d588086e40" data-title="Property"><samp class="codeph apex_code">matchMethodType</samp></td>

              <td class="entry" headers="d588086e31" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CdpIdentityResolutionMatchMethodType"><samp class="codeph apex_code">ConnectApi.CdpIdentityResolutionMatchMethodType</samp></a></td>

              <td class="entry" headers="d588086e34" data-title="Description">Match method for a match rule criterion. Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">Exact</samp>—Exact match.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">ExactNormalized</samp>—Exact normalized match.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Fuzzy</samp>—Fuzzy match with medium precision.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">FuzzyHigh</samp>—Fuzzy match with high precision.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">FuzzyLow</samp>—Fuzzy match with low precision.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d588086e37" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d588086e28 d588086e40" data-title="Property">57.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d588086e28 d588086e40" data-title="Property"><samp class="codeph apex_code">partyIdentification​Info</samp></td>

              <td class="entry" headers="d588086e31" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_identity_resolution_match_criteria_party_identification_inf.htm" title="Input representation for information when party identification is used in an identity resolution ruleset's match rule criterion."><samp class="codeph apex_code">ConnectApi.CdpIdentityResolutionMatchCriterionPartyIdentificationInfo</samp></a></td>

              <td class="entry" headers="d588086e34" data-title="Description"><span class="ph" id="partyIdentificationInfo"><a name="partyIdentificationInfo"><!-- --></a>Party Identifier information.</span></td>

              <td class="entry" headers="d588086e37" data-title="Required or Optional">Optional</td>

              <td class="entry" headers="d588086e28 d588086e40" data-title="Property">57.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d588086e28 d588086e40" data-title="Property"><samp class="codeph apex_code">shouldMatch​OnBlank</samp></td>

              <td class="entry" headers="d588086e31" data-title="Type">Boolean</td>

              <td class="entry" headers="d588086e34" data-title="Description"><span class="ph" id="shouldMatchOnBlank"><a name="shouldMatchOnBlank"><!-- --></a>Specifies whether blank fields can be used for
                  matching (<samp class="codeph apex_code"><span class="keyword">true</span></samp>) or not (<samp class="codeph apex_code"><span class="keyword">false</span></samp>).</span></td>

              <td class="entry" headers="d588086e37" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d588086e28 d588086e40" data-title="Property">57.0</td>

            </tr>

          </tbody>
        </table>

#### See Also

- [ConnectApi.CdpIdentityResolutionMatchRule](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_cdp_identity_resolution_match_rul.htm "Input representation for an identity resolution ruleset’s match rule.")