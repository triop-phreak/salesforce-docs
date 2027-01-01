---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 1f5c1457f44446e887c577caa2982e20ebe55417e37a8ebb3d34a2c8196e1931
title: ConnectApi.RecommendationDefinitionInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_recommendation_definition.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_recommendation_definition.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 339c4ba24b18b4dadc6f391c2cf7cc3a71d39968fed93fd9f05a1e6532a053f5
description: A custom recommendation definition.
---
# ConnectApi.RecommendationDefinitionInput

A custom recommendation definition.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d715334e27">Property</th>
              <th class="featureTableHeader vertical-align-top " id="d715334e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d715334e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d715334e33">Required or Optional</th>
              <th class="featureTableHeader vertical-align-top " id="d715334e35">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d715334e27 d715334e35" data-title="Property"><samp class="codeph apex_code">actionUrl</samp></td>
              <td class="entry" headers="d715334e29" data-title="Type">String</td>
              <td class="entry" headers="d715334e31" data-title="Description">URL for acting on the custom recommendation, for example, the URL to join a group.</td>
              <td class="entry" headers="d715334e33" data-title="Required or Optional">Required to create a recommendation definition<p class="p">Optional to update a recommendation
                  definition</p>
              </td>
              <td class="entry" headers="d715334e27 d715334e35" data-title="Property">35.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d715334e27 d715334e35" data-title="Property"><samp class="codeph apex_code">actionUrlName</samp></td>
              <td class="entry" headers="d715334e29" data-title="Type">String</td>
              <td class="entry" headers="d715334e31" data-title="Description">Text label for the action URL in the user interface, for example, “Launch.”</td>
              <td class="entry" headers="d715334e33" data-title="Required or Optional">Required to create a recommendation definition<p class="p">Optional to update a recommendation
                  definition</p>
              </td>
              <td class="entry" headers="d715334e27 d715334e35" data-title="Property">35.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d715334e27 d715334e35" data-title="Property"><samp class="codeph apex_code">explanation</samp></td>
              <td class="entry" headers="d715334e29" data-title="Type">String</td>
              <td class="entry" headers="d715334e31" data-title="Description">Explanation, or body, of the custom recommendation.</td>
              <td class="entry" headers="d715334e33" data-title="Required or Optional">Required to create a recommendation definition<p class="p">Optional to update a recommendation
                  definition</p>
              </td>
              <td class="entry" headers="d715334e27 d715334e35" data-title="Property">35.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d715334e27 d715334e35" data-title="Property"><samp class="codeph apex_code">name</samp></td>
              <td class="entry" headers="d715334e29" data-title="Type">String</td>
              <td class="entry" headers="d715334e31" data-title="Description">Name of the custom recommendation definition. The name is displayed in Setup.</td>
              <td class="entry" headers="d715334e33" data-title="Required or Optional">Required to create a recommendation definition<p class="p">Optional to update a recommendation
                  definition</p>
              </td>
              <td class="entry" headers="d715334e27 d715334e35" data-title="Property">35.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d715334e27 d715334e35" data-title="Property"><samp class="codeph apex_code">title</samp></td>
              <td class="entry" headers="d715334e29" data-title="Type">String</td>
              <td class="entry" headers="d715334e31" data-title="Description">Title of the custom recommendation definition.</td>
              <td class="entry" headers="d715334e33" data-title="Required or Optional">Optional</td>
              <td class="entry" headers="d715334e27 d715334e35" data-title="Property">35.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [createRecommendationDefinition(communityId, recommendationDefinition)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_Recommendations_static_methods.htm#apex_ConnectAPI_Recommendations_createRecommendationDefinition_2 "Create a custom recommendation definition.")