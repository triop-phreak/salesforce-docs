---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 9837f15238b8f0bf7742851af29f7dbc4bfec39258f3e6a277174643e1214985
title: ConnectApi.RecommendationAudienceInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_recommendation_audience.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_recommendation_audience.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: eaae10a496540e14cd94716ac181d6e4b3cca5cc4b0982e75e594e34bf690f79
description: A custom recommendation audience.
---
# ConnectApi.RecommendationAudienceInput

A custom recommendation audience.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d714599e27">Property</th>
              <th class="featureTableHeader vertical-align-top " id="d714599e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d714599e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d714599e33">Required or Optional</th>
              <th class="featureTableHeader vertical-align-top " id="d714599e35">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d714599e27 d714599e35" data-title="Property"><samp class="codeph apex_code">criteria</samp></td>

              <td class="entry" headers="d714599e29" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_audience_criteria.htm" title="Custom recommendation audience criteria type.">ConnectApi.AudienceCriteriaInput</a></samp></td>

              <td class="entry" headers="d714599e31" data-title="Description">The criteria for the custom recommendation audience type.</td>

              <td class="entry" headers="d714599e33" data-title="Required or Optional">Optional<p class="p">If not specified when creating a recommendation audience, the
                  audience criteria type defaults to custom list.</p>
              </td>

              <td class="entry" headers="d714599e27 d714599e35" data-title="Property">36.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d714599e27 d714599e35" data-title="Property"><samp class="codeph apex_code">memberOperation​Type</samp></td>

              <td class="entry" headers="d714599e29" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#RecommendationAudienceMemberOperationType"><samp class="codeph apex_code">ConnectApi.​Recommendation​AudienceMember​OperationType</samp></a></td>

              <td class="entry" headers="d714599e31" data-title="Description">The operation to carry out on the audience members. <strong class="ph b">Important:</strong> This property is available
                only in version 35.0. In version 36.0 and later, use <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_custom_list_audience_criteria.htm" title="Criteria for the custom list type of custom recommendation audience.">ConnectApi.CustomListAudienceCriteriaInput</a>.<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph nolang">Add</samp>—Adds specified members to the audience.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">Remove</samp>—Removes specified members from the audience.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d714599e33" data-title="Required or Optional">Required to update a recommendation audience<p class="p">Don’t use or specify <samp class="codeph apex_code"><span class="keyword">null</span></samp> to create a recommendation
                  audience</p>
              </td>

              <td class="entry" headers="d714599e27 d714599e35" data-title="Property">35.0 only</td>

            </tr>

            <tr>
              <td class="entry" headers="d714599e27 d714599e35" data-title="Property"><samp class="codeph apex_code">members</samp></td>

              <td class="entry" headers="d714599e29" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;String&gt;
              </td>

              <td class="entry" headers="d714599e31" data-title="Description">A collection of user IDs. <strong class="ph b">Important:</strong> This property is available only in version 35.0. In
                version 36.0 and later, use <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_custom_list_audience_criteria.htm" title="Criteria for the custom list type of custom recommendation audience.">ConnectApi.CustomListAudienceCriteriaInput</a>.<p class="p">When updating an audience, you can include up to 100 members. An audience can have up to 100,000 members, and each Experience Cloud site can have up to 100 audiences.</p>
              </td>

              <td class="entry" headers="d714599e33" data-title="Required or Optional">Required to update a recommendation audience<p class="p">Don’t use or specify <samp class="codeph apex_code"><span class="keyword">null</span></samp> to create a recommendation
                  audience</p>
              </td>

              <td class="entry" headers="d714599e27 d714599e35" data-title="Property">35.0 only</td>

            </tr>

            <tr>
              <td class="entry" headers="d714599e27 d714599e35" data-title="Property"><samp class="codeph apex_code">name</samp></td>

              <td class="entry" headers="d714599e29" data-title="Type">String</td>

              <td class="entry" headers="d714599e31" data-title="Description">The unique name of the custom recommendation audience.</td>

              <td class="entry" headers="d714599e33" data-title="Required or Optional">Optional to update a recommendation audience<p class="p">Required to create a
                  recommendation audience</p>
              </td>

              <td class="entry" headers="d714599e27 d714599e35" data-title="Property">35.0</td>

            </tr>

          </tbody>
        </table>

#### See Also

- [createRecommendationAudience(communityId, recommendationAudience)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_Recommendations_static_methods.htm#apex_ConnectAPI_Recommendations_createRecommendationAudience_3 "Create an audience for a custom recommendation.")