---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: c659072737beda578134d213a2c8b8b36f9f5ddbc20bd6fe9b423aec52c3338c
title: ConnectApi.UserActivitiesJob
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_user_activities_job.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_activities_job.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 09246debc14acbf122ea62946cfac29978126eac6bdb01192bfe6ba6d9c7b5fb
description: User activities job.
---
# ConnectApi.UserActivitiesJob

User activities job.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1249605e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1249605e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1249605e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1249605e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1249605e27" data-title="Property Name"><samp class="codeph apex_code">jobToken</samp></td>
              <td class="entry" headers="d1249605e29" data-title="Type">String</td>
              <td class="entry" headers="d1249605e31" data-title="Description"><span class="ph" id="jobToken"><a name="jobToken"><!-- --></a>Token that identifies the user activities job.</span></td>
              <td class="entry" headers="d1249605e33" data-title="Available Version">42.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1249605e27" data-title="Property Name"><samp class="codeph apex_code">jobType</samp></td>
              <td class="entry" headers="d1249605e29" data-title="Type">String</td>
              <td class="entry" headers="d1249605e31" data-title="Description"><span class="ph" id="jobType"><a name="jobType"><!-- --></a>Type of user activities job. Value is <samp class="codeph apex_code">export</samp> or <samp class="codeph apex_code">purge</samp>.</span></td>
              <td class="entry" headers="d1249605e33" data-title="Available Version">42.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1249605e27" data-title="Property Name"><samp class="codeph apex_code">message</samp></td>
              <td class="entry" headers="d1249605e29" data-title="Type">String</td>
              <td class="entry" headers="d1249605e31" data-title="Description">
                <span class="ph" id="message"><a name="message"><!-- --></a>Message describing the status and expected outcome of the job.</span>
                <p class="p">When
                  the job completes, you receive an email with information about the Salesforce file
                  that contains <samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_activity_collection.htm" title="User activity collection.">ConnectApi.UserActivityCollection</a></samp>.</p>
              </td>
              <td class="entry" headers="d1249605e33" data-title="Available Version">42.0</td>
            </tr>
          </tbody>
        </table>

#### See Also

- [exportUserActivities(communityId, userId)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ChatterUsers_static_methods.htm#apex_ConnectAPI_ChatterUsers_exportUserActivities_1 "Export Chatter-related user activity, such as bookmarks, topic endorsements, and votes.")
- [purgeUserActivities(communityId, userId)](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ChatterUsers_static_methods.htm#apex_ConnectAPI_ChatterUsers_purgeUserActivities_1 "Start a job to purge Chatter-related user activity, such as bookmarks, topic endorsements, and votes.")