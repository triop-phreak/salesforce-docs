---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 002de4c12fe1c758c26910b7e116c35135e19a17c2a2648d689cb19fab5c2095
title: ConnectApi.Zone
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_zone.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_zone.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: b8878b120107b6d253de010cd4ef7b4e05ffbf74e8fb200618fc629e25d6b7f8
description: Information about a Chatter Answers zone.
---
# ConnectApi.Zone

Information about a Chatter Answers zone.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1268932e47">Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1268932e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1268932e53">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1268932e56">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1268932e47" data-title="Name"><samp class="codeph apex_code">description</samp></td>

              <td class="entry" headers="d1268932e50" data-title="Type">String</td>

              <td class="entry" headers="d1268932e53" data-title="Description">The description of the zone.</td>

              <td class="entry" headers="d1268932e56" data-title="Available Version">29.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1268932e47" data-title="Name"><samp class="codeph apex_code">id</samp></td>

              <td class="entry" headers="d1268932e50" data-title="Type">String</td>

              <td class="entry" headers="d1268932e53" data-title="Description">The zone ID.</td>

              <td class="entry" headers="d1268932e56" data-title="Available Version">29.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1268932e47" data-title="Name"><samp class="codeph apex_code">isActive</samp></td>

              <td class="entry" headers="d1268932e50" data-title="Type">Boolean</td>

              <td class="entry" headers="d1268932e53" data-title="Description">Indicates whether or not the zone is active.</td>

              <td class="entry" headers="d1268932e56" data-title="Available Version">29.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1268932e47" data-title="Name"><samp class="codeph apex_code">isChatterAnswers</samp></td>

              <td class="entry" headers="d1268932e50" data-title="Type">Boolean</td>

              <td class="entry" headers="d1268932e53" data-title="Description">Indicates whether or not the zone is available for Chatter Answers.</td>

              <td class="entry" headers="d1268932e56" data-title="Available Version">29.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1268932e47" data-title="Name"><samp class="codeph apex_code">name</samp></td>

              <td class="entry" headers="d1268932e50" data-title="Type">String</td>

              <td class="entry" headers="d1268932e53" data-title="Description">Name of the zone.</td>

              <td class="entry" headers="d1268932e56" data-title="Available Version">29.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1268932e47" data-title="Name"><samp class="codeph apex_code">url</samp></td>

              <td class="entry" headers="d1268932e50" data-title="Type">String</td>

              <td class="entry" headers="d1268932e53" data-title="Description">The URL of the zone.</td>

              <td class="entry" headers="d1268932e56" data-title="Available Version">30.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1268932e47" data-title="Name"><samp class="codeph apex_code">visibility</samp></td>

              <td class="entry" headers="d1268932e50" data-title="Type"><samp class="codeph apex_code">ConnectApi.​ZoneShowIn</samp></td>

              <td class="entry" headers="d1268932e53" data-title="Description">Zone visibility type.<ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">Community</samp>—Available in an Experience Cloud site.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Internal</samp>—Available internally only.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Portal</samp>—Available in a portal.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d1268932e56" data-title="Available Version">29.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1268932e47" data-title="Name"><samp class="codeph apex_code">visibilityId</samp></td>

              <td class="entry" headers="d1268932e50" data-title="Type">String</td>

              <td class="entry" headers="d1268932e53" data-title="Description">If the zone is available in a site, this property contains the ID of the site. If the
                zone is available to all sites, this property contains the value <samp class="codeph apex_code">All</samp>.</td>

              <td class="entry" headers="d1268932e56" data-title="Available Version">29.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.ZonePage](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_zonePage.htm "Page of zones.")