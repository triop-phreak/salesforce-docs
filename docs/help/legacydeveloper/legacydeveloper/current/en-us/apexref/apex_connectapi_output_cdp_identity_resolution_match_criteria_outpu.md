---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: a33d002a9ce6b12232fb91f26c6ea40321ee5009b946f105748dbf9f94fff8eb
title: ConnectApi.CdpIdentityResolutionMatchCriterionOutput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_cdp_identity_resolution_match_criteria_outpu.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_identity_resolution_match_criteria_outpu.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 64fde00050e50d1a176dbcdece6559f984c0ff84c619b3a9769a2e7464b1150f
description: Identity resolution ruleset's match rule criterion.
---
# ConnectApi.CdpIdentityResolutionMatchCriterionOutput

Identity resolution ruleset's match rule criterion.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d861682e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d861682e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d861682e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d861682e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d861682e27" data-title="Property Name"><samp class="codeph nolang">caseSensitiveMatch</samp></td>

              <td class="entry" headers="d861682e29" data-title="Type">Boolean</td>

              <td class="entry" headers="d861682e31" data-title="Description">Specifies whether the criterion match is case sensitive (<samp class="codeph nolang">true</samp>) or not (<samp class="codeph nolang">false</samp>). Available only when matching is based on the <a class="xref" href="https://help.salesforce.com/s/articleView?id=data.c360_a_match_rules.htm&amp;type=5&amp;language=en_US" target="_blank">party identifier</a>.</td>

              <td class="entry" headers="d861682e33" data-title="Available Version">58.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d861682e27" data-title="Property Name"><samp class="codeph apex_code">entityName</samp></td>

              <td class="entry" headers="d861682e29" data-title="Type">String</td>

              <td class="entry" headers="d861682e31" data-title="Description">API name of the Data Model Object the match rule applies to.</td>

              <td class="entry" headers="d861682e33" data-title="Available Version">57.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d861682e27" data-title="Property Name"><samp class="codeph apex_code">fieldName</samp></td>

              <td class="entry" headers="d861682e29" data-title="Type">String</td>

              <td class="entry" headers="d861682e31" data-title="Description">Name of the field the criterion applies to.</td>

              <td class="entry" headers="d861682e33" data-title="Available Version">57.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d861682e27" data-title="Property Name"><samp class="codeph apex_code">matchMethodType</samp></td>

              <td class="entry" headers="d861682e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#CdpIdentityResolutionMatchMethodType"><samp class="codeph apex_code">ConnectApi.CdpIdentityResolutionMatchMethodType</samp></a></td>

              <td class="entry" headers="d861682e31" data-title="Description">Match method for a match rule criterion. Values are:<ul class="ul bulletList">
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

              <td class="entry" headers="d861682e33" data-title="Available Version">57.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d861682e27" data-title="Property Name"><samp class="codeph apex_code">partyIdentification​Info</samp></td>

              <td class="entry" headers="d861682e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_identity_resolution_match_criteria_party_identification_info_outpu.htm" title="Information when party identification is used in an identity resolution ruleset's match rule criterion."><samp class="codeph apex_code">ConnectApi.CdpIdentityResolutionMatchCriterionPartyIdentificationInfoOutput</samp></a></td>

              <td class="entry" headers="d861682e31" data-title="Description">Party Identifier information.</td>

              <td class="entry" headers="d861682e33" data-title="Available Version">57.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d861682e27" data-title="Property Name"><samp class="codeph apex_code">shouldMatchOnBlank</samp></td>

              <td class="entry" headers="d861682e29" data-title="Type">Boolean</td>

              <td class="entry" headers="d861682e31" data-title="Description">Specifies whether blank fields can be used for matching (<samp class="codeph apex_code"><span class="keyword">true</span></samp>) or not (<samp class="codeph apex_code"><span class="keyword">false</span></samp>).</td>

              <td class="entry" headers="d861682e33" data-title="Available Version">57.0</td>

            </tr>

          </tbody>
        </table>

#### See Also

- [ConnectApi.CdpIdentityResolutionMatchRuleOutput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_cdp_identity_resolution_match_rule_outpu.htm "Identity resolution ruleset’s match rule.")