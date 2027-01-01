---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 75839ee9a98804cd5be7a450568f137823a4ec7f95c0fc369c606700a6e92cb5
title: ConnectApi.AudienceCriterionInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_audience_criterion.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_audience_criterion.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 39f01a9f57ee4b3ca3d02d579e8eae66ce8dbba86bb7ac699bae76a9bf4bb400
description: Personalization audience criterion.
---
# ConnectApi.AudienceCriterionInput

Personalization audience criterion.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d556607e27">Property</th>
              <th class="featureTableHeader vertical-align-top " id="d556607e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d556607e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d556607e33">Required or Optional</th>
              <th class="featureTableHeader vertical-align-top " id="d556607e35">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d556607e27 d556607e35" data-title="Property"><samp class="codeph apex_code">criterion</samp></td>
              <td class="entry" headers="d556607e29" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_audience_criterion_value.htm" title="Audience criterion value."><samp class="codeph apex_code">ConnectApi.​AudienceCriterion​ValueInput</samp></a>&gt;
              </td>
              <td class="entry" headers="d556607e31" data-title="Description">List of mappings of audience criteria fields and values.</td>
              <td class="entry" headers="d556607e33" data-title="Required or Optional">Required when creating an audience<p class="p">Optional when updating an audience</p>
              </td>
              <td class="entry" headers="d556607e27 d556607e35" data-title="Property">48.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d556607e27 d556607e35" data-title="Property"><samp class="codeph apex_code">criterionNumber</samp></td>
              <td class="entry" headers="d556607e29" data-title="Type">Integer</td>
              <td class="entry" headers="d556607e31" data-title="Description">Number associated with the audience criterion in a formula. For example, (1 AND 2) OR 3. If unspecified, criteria are assigned numbers in the order that they’re added.</td>
              <td class="entry" headers="d556607e33" data-title="Required or Optional">Optional</td>
              <td class="entry" headers="d556607e27 d556607e35" data-title="Property">48.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d556607e27 d556607e35" data-title="Property"><samp class="codeph apex_code">criterionOperator</samp></td>
              <td class="entry" headers="d556607e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#audienceCriteriaOperatorEnum"><samp class="codeph apex_code">ConnectApi.​AudienceCriteria​Operator</samp></a></td>
              <td class="entry" headers="d556607e31" data-title="Description">Operator used in the personalization audience criterion. Values
                are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph nolang">Contains</samp></li>
                  <li class="li"><samp class="codeph nolang">Equal</samp></li>
                  <li class="li"><samp class="codeph nolang">GreaterThan</samp></li>
                  <li class="li"><samp class="codeph nolang">GreaterThanOrEqual</samp></li>
                  <li class="li"><samp class="codeph nolang">Includes</samp></li>
                  <li class="li"><samp class="codeph nolang">LessThan</samp></li>
                  <li class="li"><samp class="codeph nolang">LessThanOrEqual</samp></li>
                  <li class="li"><samp class="codeph nolang">NotEqual</samp></li>
                  <li class="li"><samp class="codeph nolang">NotIncludes</samp></li>
                  <li class="li"><samp class="codeph nolang">StartsWith</samp></li>
                </ul>
              </td>
              <td class="entry" headers="d556607e33" data-title="Required or Optional">Required when creating an audience<p class="p">Optional when updating an audience</p>
              </td>
              <td class="entry" headers="d556607e27 d556607e35" data-title="Property">48.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d556607e27 d556607e35" data-title="Property"><samp class="codeph apex_code">criterionType</samp></td>
              <td class="entry" headers="d556607e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#audienceCriteriaType"><samp class="codeph apex_code">ConnectApi.​AudienceCriteria​Type</samp></a></td>
              <td class="entry" headers="d556607e31" data-title="Description">Type of personalization audience criterion. Values
                are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph nolang">Audience</samp>—Criterion based on audience.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">Default</samp>—Audience has no criteria.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">Domain</samp>—Criterion based on domain.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">FieldBased</samp>—Criterion based on object fields.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">GeoLocation</samp>—Criterion based on location.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">Permission</samp>—Criterion based on standard or custom permissions.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">Profile</samp>—Criterion based on profile.
                  </li>
                </ul>
              </td>
              <td class="entry" headers="d556607e33" data-title="Required or Optional">Required when creating an audience<p class="p">Optional when updating an audience</p>
              </td>
              <td class="entry" headers="d556607e27 d556607e35" data-title="Property">48.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.AudienceInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_audience.htm "A personalization audience.")