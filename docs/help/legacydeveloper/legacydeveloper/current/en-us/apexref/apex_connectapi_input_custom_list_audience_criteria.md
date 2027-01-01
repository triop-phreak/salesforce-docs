---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 047e74e2f16321b244d4779c05c56920c2774205eb7b5697c60bbbed96f0af0b
title: ConnectApi.CustomListAudienceCriteriaInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_custom_list_audience_criteria.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_custom_list_audience_criteria.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 263f9779bb3b4e9f39ad8028c936470f0013da440dde49e469815822cc5e187f
description: Criteria for the custom list type of custom recommendation audience.
---
# ConnectApi.CustomListAudienceCriteriaInput

Criteria for the custom list type of custom recommendation audience.

Subclass of [ConnectApi.AudienceCriteriaInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_audience_criteria.htm "Custom recommendation audience criteria type.").

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d620324e47">Property</th>

              <th class="featureTableHeader vertical-align-top " id="d620324e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d620324e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d620324e56">Required or Optional</th>

              <th class="featureTableHeader vertical-align-top " id="d620324e59">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d620324e47 d620324e59" data-title="Property"><samp class="codeph apex_code">member​OperationType</samp></td>

              <td class="entry" headers="d620324e50" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#RecommendationAudienceMemberOperationType"><samp class="codeph apex_code">ConnectApi.​Recommendation​AudienceMember​OperationType</samp></a></td>

              <td class="entry" headers="d620324e53" data-title="Description">The operation to carry out on the audience members. Values are:<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph nolang">Add</samp>—Adds specified members to the audience.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">Remove</samp>—Removes specified members from the audience.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d620324e56" data-title="Required or Optional">Required to update a recommendation audience<p class="p">Don’t use or specify <samp class="codeph apex_code"><span class="keyword">null</span></samp> to create a recommendation
                  audience</p>
              </td>

              <td class="entry" headers="d620324e47 d620324e59" data-title="Property">36.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d620324e47 d620324e59" data-title="Property"><samp class="codeph apex_code">members</samp></td>

              <td class="entry" headers="d620324e50" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;String&gt;
              </td>

              <td class="entry" headers="d620324e53" data-title="Description">A collection of user IDs.<p class="p">When updating an audience, you can include up to 100 members. An audience can have up to 100,000 members, and each Experience Cloud site can have up to 100 audiences.</p>
              </td>

              <td class="entry" headers="d620324e56" data-title="Required or Optional">Required to update a recommendation audience<p class="p">Don’t use or specify <samp class="codeph apex_code"><span class="keyword">null</span></samp> to create a recommendation
                  audience</p>
              </td>

              <td class="entry" headers="d620324e47 d620324e59" data-title="Property">36.0</td>

            </tr>

          </tbody>

        </table>