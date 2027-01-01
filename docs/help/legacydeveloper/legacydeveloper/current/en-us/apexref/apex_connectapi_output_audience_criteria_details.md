---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 968b7c9fd0dd8bde593f728db7dad8751c18abae24b76e34c182505141e0dff7
title: ConnectApi.AudienceCriteriaDetail
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_audience_criteria_details.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_audience_criteria_details.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5ed64b4ddab88f8671c7d7babf438175eae53db3a2a7c1098964990e35774b4b
description: Personalization audience criteria.
---
# ConnectApi.AudienceCriteriaDetail

Personalization audience criteria.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d812338e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d812338e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d812338e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d812338e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d812338e27" data-title="Property Name"><samp class="codeph apex_code">criterion</samp></td>

              <td class="entry" headers="d812338e29" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_audience_criterion_details.htm" title="Audience criterion information."><samp class="codeph apex_code">ConnectApi.​AudienceCriterion​Detail</samp></a>&gt;
              </td>

              <td class="entry" headers="d812338e31" data-title="Description">List of mappings of audience criteria fields and values.</td>

              <td class="entry" headers="d812338e33" data-title="Available Version">48.0</td>

            </tr>
            <tr>
              <td class="entry" headers="d812338e27" data-title="Property Name"><samp class="codeph apex_code">criterionNumber</samp></td>
              <td class="entry" headers="d812338e29" data-title="Type">Integer</td>
              <td class="entry" headers="d812338e31" data-title="Description">Number associated with the audience criterion in a formula. For example, (1 AND 2) OR 3. If unspecified, criteria are assigned numbers in the order that they’re added.</td>
              <td class="entry" headers="d812338e33" data-title="Available Version">48.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d812338e27" data-title="Property Name"><samp class="codeph apex_code">criterionOperator</samp></td>
              <td class="entry" headers="d812338e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#audienceCriteriaOperatorEnum"><samp class="codeph apex_code">ConnectApi.​AudienceCriteria​Operator</samp></a></td>
              <td class="entry" headers="d812338e31" data-title="Description">Operator used in the personalization audience criterion. Values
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
              <td class="entry" headers="d812338e33" data-title="Available Version">48.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d812338e27" data-title="Property Name"><samp class="codeph apex_code">criterionType</samp></td>
              <td class="entry" headers="d812338e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#audienceCriteriaType"><samp class="codeph apex_code">ConnectApi.​AudienceCriteria​Type</samp></a></td>
              <td class="entry" headers="d812338e31" data-title="Description">Type of personalization audience criterion. Values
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
              <td class="entry" headers="d812338e33" data-title="Available Version">48.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [ConnectApi.Audience](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_audience.htm "A personalization audience.")