---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 11da14aaa22e1a373a00ab119e120793a2df2ee527e2dd3880126dccc5df6a99
title: ConnectApi.UserMissionActivitiesJob
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_user_mission_activities_job.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_mission_activities_job.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: dbf5249bcffb659d13aa484c5d0d40df234f8bc80630f22c085fb4c3468e6bc6
description: User mission activities job.
---
# ConnectApi.UserMissionActivitiesJob

User mission activities job.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1254649e27">Property Name</th>
              <th class="featureTableHeader vertical-align-top " id="d1254649e29">Type</th>
              <th class="featureTableHeader vertical-align-top " id="d1254649e31">Description</th>
              <th class="featureTableHeader vertical-align-top " id="d1254649e33">Available Version</th>
            </tr>
          </thead>
          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1254649e27" data-title="Property Name"><samp class="codeph apex_code">jobToken</samp></td>
              <td class="entry" headers="d1254649e29" data-title="Type">String</td>
              <td class="entry" headers="d1254649e31" data-title="Description"><span class="ph" id="jobToken"><a name="jobToken"><!-- --></a>Token that identifies the mission user activities job.</span></td>
              <td class="entry" headers="d1254649e33" data-title="Available Version">45.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1254649e27" data-title="Property Name"><samp class="codeph apex_code">jobType</samp></td>
              <td class="entry" headers="d1254649e29" data-title="Type">String</td>
              <td class="entry" headers="d1254649e31" data-title="Description"><span class="ph" id="jobType"><a name="jobType"><!-- --></a>Type of user activities job, either <samp class="codeph apex_code">export</samp> or <samp class="codeph apex_code">purge</samp>.</span></td>
              <td class="entry" headers="d1254649e33" data-title="Available Version">45.0</td>
            </tr>
            <tr>
              <td class="entry" headers="d1254649e27" data-title="Property Name"><samp class="codeph apex_code">message</samp></td>
              <td class="entry" headers="d1254649e29" data-title="Type">String</td>
              <td class="entry" headers="d1254649e31" data-title="Description">
                <span class="ph" id="message"><a name="message"><!-- --></a>Message describing the status and expected outcome of the job.</span>
                <p class="p">When
                  the job completes, you receive an email with information about the Salesforce file
                  that contains <samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_mission_activity_collection.htm" title="List of mission activities for a user.">ConnectApi.UserMissionActivityCollection</a></samp>.</p>
              </td>
              <td class="entry" headers="d1254649e33" data-title="Available Version">45.0</td>
            </tr>
          </tbody>
        </table>