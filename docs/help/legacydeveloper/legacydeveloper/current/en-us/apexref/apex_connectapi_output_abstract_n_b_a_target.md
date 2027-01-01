---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: ab7fa636468e11b5056e18118e3da7eb068699c265880661001f49b819ab882d
title: ConnectApi.AbstractNBATarget
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_abstract_n_b_a_target.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_abstract_n_b_a_target.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: a6fd9cb23230d0c094081fb2d1f703b4c16ee4bc830741eda971ecf716103e7a
description: A recommendation target of a recommendation strategy.
---
# ConnectApi.AbstractNBATarget

A recommendation target of a recommendation strategy.

This class is abstract.

Superclass of [ConnectApi.NBANativeRecommendation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_n_b_a_proposition_recommendation.htm "A record the user is recommended to take action on.").

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d776117e50">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d776117e53">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d776117e56">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d776117e59">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d776117e50" data-title="Property Name"><samp class="codeph apex_code">type</samp></td>

              <td class="entry" headers="d776117e53" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#NBATargetTypeEnum"><samp class="codeph apex_code">ConnectApi.​NBATargetType</samp></a></td>

              <td class="entry" headers="d776117e56" data-title="Description">Type of target.
                Values are:<ul class="ul bulletList">
                  <li class="li"><samp class="codeph apex_code">Recommendation</samp></li>
                </ul>
              </td>

              <td class="entry" headers="d776117e59" data-title="Available Version">45.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.NBARecommendation](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_n_b_a_recommendation.htm "A recommendation returned by a recommendation strategy.")