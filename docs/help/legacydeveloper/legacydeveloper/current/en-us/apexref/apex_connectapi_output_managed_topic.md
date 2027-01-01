---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: f4f91e6ef92f860ee7a33b48844fb7cc92a80ca4749a12c0d8023e7245d84414
title: ConnectApi.ManagedTopic
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_output_managed_topic.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_topic.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: f8236b3cd904790c4e41524ab9bd6b7735548c3c16e42147056fccceeb7a0367
description: Represents a managed topic in an Experience Cloud site.
---
# ConnectApi.ManagedTopic

Represents a managed topic in an Experience Cloud site.

<table class="featureTable sort_table" summary="">
          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d1075571e40">Property Name</th>

              <th class="featureTableHeader vertical-align-top " id="d1075571e43">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d1075571e46">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d1075571e49">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d1075571e40" data-title="Property Name"><samp class="codeph apex_code">children</samp></td>

              <td class="entry" headers="d1075571e43" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;<samp class="codeph apex_code"><a class="xref" href="#" title="Represents a managed topic in an Experience Cloud site.">ConnectApi.​ManagedTopic</a></samp>&gt;
              </td>

              <td class="entry" headers="d1075571e46" data-title="Description"><span class="ph" id="childrenDesc"><a name="childrenDesc"><!-- --></a>Children managed topics of the managed topic; <samp class="codeph apex_code"><span class="keyword">null</span></samp> if the <samp class="codeph apex_code">depth</samp> request parameter isn’t specified or is
                  <kbd class="ph userinput">1</kbd>.</span></td>

              <td class="entry" headers="d1075571e49" data-title="Available Version">35.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1075571e40" data-title="Property Name"><samp class="codeph apex_code">id</samp></td>

              <td class="entry" headers="d1075571e43" data-title="Type">String</td>

              <td class="entry" headers="d1075571e46" data-title="Description"><span class="ph" id="id"><a name="id"><!-- --></a>ID of managed topic.</span></td>

              <td class="entry" headers="d1075571e49" data-title="Available Version">32.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1075571e40" data-title="Property Name"><samp class="codeph apex_code">managedTopicType</samp></td>

              <td class="entry" headers="d1075571e43" data-title="Type"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/connectAPI_enums.htm#ManagedTopicType_enum"><samp class="codeph apex_code">ConnectApi.Managed​Topic​Type</samp></a></td>

              <td class="entry" headers="d1075571e46" data-title="Description">
                <span class="ph" id="managedTopicType"><a name="managedTopicType"><!-- --></a>Type of managed topic.</span>
                <ul class="ul bulletList">
                  <li class="li">
                    <samp class="codeph apex_code">Content</samp>—Topics that are associated with native content.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">Featured</samp>—Topics that are featured, for example, on the Experience Cloud site home page, but don’t provide overall navigation.
                  </li>
                  <li class="li">
                    <samp class="codeph nolang">Navigational</samp>—Topics that display in a navigational menu in the Experience Cloud site.
                  </li>
                </ul>
              </td>

              <td class="entry" headers="d1075571e49" data-title="Available Version">32.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1075571e40" data-title="Property Name"><samp class="codeph apex_code">parent</samp></td>

              <td class="entry" headers="d1075571e43" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_reference.htm" title="Reference to a record.">ConnectApi.Reference</a></samp></td>

              <td class="entry" headers="d1075571e46" data-title="Description"><span class="ph" id="parentDesc"><a name="parentDesc"><!-- --></a>Parent managed topic of the managed topic.</span></td>

              <td class="entry" headers="d1075571e49" data-title="Available Version">35.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1075571e40" data-title="Property Name"><samp class="codeph apex_code">topic</samp></td>

              <td class="entry" headers="d1075571e43" data-title="Type"><samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_topic.htm" title="Topic.">ConnectApi.​Topic</a></samp></td>

              <td class="entry" headers="d1075571e46" data-title="Description"><span class="ph" id="topic"><a name="topic"><!-- --></a>Information about the topic.</span></td>

              <td class="entry" headers="d1075571e49" data-title="Available Version">32.0</td>

            </tr>

            <tr>
              <td class="entry" headers="d1075571e40" data-title="Property Name"><samp class="codeph apex_code">url</samp></td>

              <td class="entry" headers="d1075571e43" data-title="Type">String</td>

              <td class="entry" headers="d1075571e46" data-title="Description"><span class="ph" id="url"><a name="url"><!-- --></a>Connect REST API URL to the managed topic.</span></td>

              <td class="entry" headers="d1075571e49" data-title="Available Version">32.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.ManagedTopicCollection](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_output_managed_topic_collection.htm "A collection of managed topics.")