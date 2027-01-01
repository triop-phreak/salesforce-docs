---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 92c8c05b7ddf14b795464e1151d8d50e37abe3593cf5d82c9eb3f1cf148a4e33
title: ConnectApi.AudienceCriteria
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_audience_criteria.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_audience_criteria.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 5e0a48c5f98c7a034449f89b042ace7954f84c53ee9b02c0e74e9f9eb3093e30
description: Custom recommendation audience criteria.
---
# ConnectApi.AudienceCriteria

Custom recommendation audience criteria.

This class is abstract.

This class is a superclass of:

- [ConnectApi.CustomListAudienceCriteria](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_custom_list_audience_criteria.htm "Criteria for the custom list type of custom recommendation audience.")
- [ConnectApi.NewUserAudienceCriteria](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_new_user_audience_criteria.htm "Criteria for the new members type of custom recommendation audience.")

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d812046e63">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d812046e66">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d812046e69">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d812046e72">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d812046e63" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d812046e66" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#RecommendationAudCriteriaTypeEnum"><samp class="codeph apex_code">ConnectApi.​RecommendationAudience​CriteriaType</samp></a></td>

              <td class="entry" headers="d812046e69" data-title="Description">Specifies the custom recommendation audience criteria type. One of these
                values:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">CustomList</samp>—A custom list of users makes up the audience.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">MaxDaysInCommunity</samp>—New members make up the audience.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d812046e72" data-title="Available Version">36.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.RecommendationAudience](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_recommendation_audience.htm "A custom recommendation audience.")