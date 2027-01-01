---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 040d4a9821cffdd0b369b5e6b78b4a3afd56775330a4be8b5fa2f36f8363f672
title: ConnectApi.UserProfileTab
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_user_profile_tab.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_profile_tab.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 29158e00038d3871f8294f037a5188385a70ff00113909852fa2ba29a294b1b0
description: Information about a profile tab.
---
# ConnectApi.UserProfileTab

Information about a profile tab.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1257269e47">Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1257269e50">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1257269e53">Descriptio</th>

              <th class="featureTableHeader vertical-align-top " id="d1257269e56">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1257269e47" data-title="Name"><samp class="codeph apex_code">id</samp></td>

              <td class="entry" headers="d1257269e50" data-title="Type">String</td>

              <td class="entry" headers="d1257269e53" data-title="Descriptio"><span class="ph" id="userProfileTab_id"><a name="userProfileTab_id"><!-- --></a>The tab’s unique identifier or 18–character
                  ID</span></td>

              <td class="entry" headers="d1257269e56" data-title="Available Version">29.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1257269e47" data-title="Name"><samp class="codeph apex_code">isDefault</samp></td>

              <td class="entry" headers="d1257269e50" data-title="Type">Boolean</td>

              <td class="entry" headers="d1257269e53" data-title="Descriptio"><span class="ph" id="userProfileTab_isDefault"><a name="userProfileTab_isDefault"><!-- --></a>Specifies if the tab appears first when clicking the
                  user profile (<samp class="codeph apex_code"><span class="keyword">true</span></samp>) or not (<samp class="codeph apex_code"><span class="keyword">false</span></samp>)</span></td>

              <td class="entry" headers="d1257269e56" data-title="Available Version">29.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1257269e47" data-title="Name"><samp class="codeph apex_code">tabType</samp></td>

              <td class="entry" headers="d1257269e50" data-title="Type">
                <samp class="codeph apex_code">ConnectApi.​UserProfile​TabType</samp>
                Enum
              </td>

              <td class="entry" headers="d1257269e53" data-title="Descriptio">
                <span class="ph" id="userProfileTab_tabType"><a name="userProfileTab_tabType"><!-- --></a>Specifies the type of tab</span>
                <ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">CustomVisualForce</samp>—Tab that displays data from a Visualforce page.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">CustomWeb</samp>—Tab that displays data from any external web-based application or web page.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Element</samp>—Tab that displays generic content inline.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Feed</samp>—Tab that displays the Chatter feed.
                  </li>
                  <li class="li">
                    <samp class="codeph apex_code">Overview</samp>—Tab that displays user details.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d1257269e56" data-title="Available Version">29.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1257269e47" data-title="Name"><samp class="codeph apex_code">tabUrl</samp></td>

              <td class="entry" headers="d1257269e50" data-title="Type">String</td>

              <td class="entry" headers="d1257269e53" data-title="Descriptio"><span class="ph" id="userProfileTab_tabUrl"><a name="userProfileTab_tabUrl"><!-- --></a>The current tab’s content URL (for non built-in
                  tab types)</span></td>

              <td class="entry" headers="d1257269e56" data-title="Available Version">29.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.UserProfile](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_user_profile.htm "Details necessary to render a view of a user profile.")