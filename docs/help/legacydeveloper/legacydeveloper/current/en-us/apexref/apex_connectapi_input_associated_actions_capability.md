---
schema_version: "1"
llms_txt: https://docs.salesforce.com/legacydeveloper/llms.txt
id: 046867db354969f8e7a12e36ee949c7313ef5a36053082691702c58acc83f833
title: ConnectApi.AssociatedActionsCapabilityInput
collection: legacydeveloper
version: current
locale: en-us
portal_url: https://docs.salesforce.com/legacydeveloper/current/en-us/apexref/apex_connectapi_input_associated_actions_capability.md
canonical_url: https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_associated_actions_capability.htm
source_site: developer.salesforce.com
content_type: documentation
content_hash: 0a726ac38a06ab722e0cf71caa284c632e95e72a1810bd9a3e6d4c4d737f6d0b
description: A list of action link groups to associate with a feed element. To associate an action link group with a feed element, the call must be made from the Apex namespace that created the action link definition. In addition, the user making the call must have created the definition or have View All Data permission.
---
# ConnectApi.AssociatedActionsCapabilityInput

A list of action link groups to associate with a feed element. To associate an action link group with a feed element, the call must be made from the Apex namespace that created the action link definition. In addition, the user making the call must have created the definition or have View All Data permission.

An action link is a button on a feed element. Clicking an action link can take a user to a Web page, initiate a file download, or invoke an API call to Salesforce or to an external server. An action link includes a URL and an HTTP method, and can include a request body and header information, such as an OAuth token for authentication. Use action links to integrate Salesforce and third-party services into the feed so that users can drive productivity and accelerate innovation.

<table class="featureTable sort_table" summary="">




          <thead class="thead sorted" align="left">
            <tr>
              <th class="featureTableHeader vertical-align-top " id="d553623e39">Property</th>

              <th class="featureTableHeader vertical-align-top " id="d553623e42">Type</th>

              <th class="featureTableHeader vertical-align-top " id="d553623e45">Description</th>

              <th class="featureTableHeader vertical-align-top " id="d553623e48">Required or Optional</th>

              <th class="featureTableHeader vertical-align-top " id="d553623e51">Available Version</th>

            </tr>

          </thead>

          <tbody class="tbody">
            <tr>
              <td class="entry" headers="d553623e39 d553623e51" data-title="Property"><samp class="codeph apex_code">actionLink​GroupIds</samp></td>

              <td class="entry" headers="d553623e42" data-title="Type">
                <a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_methods_system_list.htm#apex_methods_system_list" title="Contains methods for the List collection type.">List</a>&lt;String&gt;
              </td>

              <td class="entry" headers="d553623e45" data-title="Description">The action link group IDs to associate with the feed element. Associate one <samp class="codeph nolang">Primary</samp> and up to 10 total action link groups to a feed item. Action link groups are returned in the order specified in this property.<p class="p">An action link group ID is returned from a call to <samp class="codeph apex_code"><a class="xref" href="https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_ConnectAPI_ActionLinks_static_methods.htm#apex_ConnectAPI_ActionLinks_createActionLinkGroupDefinition_1" title="Create an action link group definition. To associate an action link group with a feed element, first create an action link group definition. Then post a feed element with an associated actions capability.">ConnectApi.ActionLinks.​<samp class="codeph apex_code">createActionLinkGroupDefinition​(communityId,
                        actionLinkGroup)</samp></a></samp>.</p>
              </td>

              <td class="entry" headers="d553623e48" data-title="Required or Optional">Required</td>

              <td class="entry" headers="d553623e39 d553623e51" data-title="Property">33.0</td>

            </tr>

          </tbody>

        </table>

#### See Also

- [ConnectApi.FeedElementCapabilitiesInput](https://developer.salesforce.com/docs/atlas.en-us.apexref.meta/apexref/apex_connectapi_input_feed_element_capabilities.htm "A container for all capabilities that can be included when creating a feed element.")