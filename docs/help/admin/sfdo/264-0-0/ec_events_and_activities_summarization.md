---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 81433ccc6c1cfe3065162e498ed51114502075f554d8c0626093483bf982c629
title: Events and Activities Summarization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_events_and_activities_summarization.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_events_and_activities_summarization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 68c8171b2f25fabdb35f8931d9a770e8425e5582a9b21268f4b1977ae50625dc
description: Use Flow Builder to create a summary for Alumni Engagement Metrics that describes the participation of an alumnus in events and activities that are designed to foster connection and pride within the alumni community.
products:
  - Education
release: "264"
---
# Events and Activities Summarization

Use Flow Builder to create a summary for Alumni Engagement Metrics that describes the participation of an alumnus in events and activities that are designed to foster connection and pride within the alumni community.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26854e74">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26854e77">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e74 ">To configure Alumni Engagement Metrics: </td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e77 ">
            <p>Education Cloud Full Access</p>
            <p>AND</p>
            <p>Einstein for Education Cloud
              Access </p>
            <p>AND </p>
            <p>Data Cloud Architect</p>
            <p>AND
            </p>
            <p style="margin-bottom:0;">Prompt Template Manager </p>
          </td>

        </tr>
      </tbody>
    </table>

Create a template-triggered prompt flow and add and configure these elements. See [Build a Flow](https://help.salesforce.com/s/articleView?id=platform.flow_build.htm&language=en_US).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:20%">
        <col style="width:80%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26854e126">
            <p style="margin-bottom:0;">Element</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d26854e132">Configuration</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e126 ">Start</td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e132 ">
            <ol>
              <li>
                <p>Select <strong class="uicontrol">Automatic Inputs</strong> as the input
                  type. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Engagement Visualization Template
                    Capability</strong> as the prompt template type.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e126 ">Get Records</td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e132 ">
            <ol>
              <li>
                <p>In Label, enter <kbd>Get Contact</kbd>, and then
                  press Tab to automatically populate the API name. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Salesforce Object</strong> as the data
                  source. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Contact</strong> as the object. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">All Conditions Are Met (AND)</strong> as
                  the condition requirement. </p>
              </li>

              <li>
                <p>In Field, find and select <strong class="uicontrol">Id</strong>. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Equals</strong> as the operator. </p>
              </li>

              <li>
                <p>In Value, select <strong class="uicontrol">$Input &gt; ContextRecord &gt;
                    Contact ID</strong>. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Only the first record</strong>. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Automatically store all
                    fields</strong>.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e126 ">Add Prompt Instructions</td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e132 ">
            <ol>
              <li>
                <p>In Label, enter <kbd>Add Contact Name to the
                    Prompt</kbd>, and then press Tab to automatically
                  populate the API name. </p>
              </li>

              <li>
                <p>In Prompt Instructions, enter <kbd>{ "Name" :
                    "{!Get_Contact.Name}", "Details": [</kbd>.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e126 ">Get Records</td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e132 ">
            <ol>
              <li>
                <p>In Label, enter <kbd>Get Engagement
                    Actions</kbd>, and then press Tab to automatically
                  populate the API name. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Data Cloud Object</strong> as the data
                  source. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">default</strong> as the data space. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Engagement Action</strong> as the
                  object. </p>
              </li>

              <li>
                <p>Enter <kbd>1 AND 2 AND 3</kbd> as the condition
                  logic. </p>
              </li>

              <li>
                <p>Set these conditions. </p>
                <ul>
                  <li>
                    <p>ssot__IndividualId__c Equals $Input &gt;
                      ContextRecord &gt; Contact ID</p>
                  </li>

                  <li>
                    <p> ssot__EngagementCategory__c Equals
                      ExperientialCategory </p>
                  </li>

                  <li>
                    <p>ssot__EngagementDateTime__c Greater Than or Equal
                      CurrentYear </p>
                  </li>

                </ul>

              </li>

              <li>
                <p>Select <strong class="uicontrol">All Records</strong>. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Automatically store all
                    fields</strong>.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e126 ">Loop</td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e132 ">
            <ol>
              <li>
                <p>In Label, enter <kbd>Loop Through Engagement
                    Actions</kbd>, and then press Tab to automatically
                  populate the API name. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Get Engagement Actions</strong> as the
                  collection variable. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">First item to last item</strong> as the
                  direction.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e126 ">Assignment</td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e132 ">
            <ol>
              <li>
                <p>In Label, enter <kbd>Set Channel Engagement
                    Ids</kbd>, and then press Tab to automatically
                  populate the API name. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">ChannelEngagementIds</strong> as the
                  variable. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Add</strong> as the operator. </p>
              </li>

              <li>
                <p>In Value, select <strong class="uicontrol">Engagement Actions &gt; Channel
                    Engagement</strong>.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e126 ">Get Records</td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e132 ">
            <ol>
              <li>
                <p>In Label, enter <kbd>Get Channel
                    Engagements</kbd>, and then press Tab to
                  automatically populate the API name. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Data Cloud Object</strong> as the data
                  source. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Default</strong> as the data space. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Channel Engagement</strong> as the
                  object. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">All Conditions Are Met (AND)</strong> as
                  the condition requirement. </p>
              </li>

              <li>
                <p>In Field, find and select <strong class="uicontrol">ssot__Id__c</strong>.
                </p>
              </li>

              <li>
                <p> Select <strong class="uicontrol">In</strong> as the operator. </p>
              </li>

              <li>
                <p>In Value, find and select
                  <strong class="uicontrol">ChannelEngagementIds</strong>.
                </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Not Sorted</strong> as the sort order.
                </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">All Records</strong>. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Automatically store all
                    fields</strong>.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e126 ">Loop</td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e132 ">
            <ol>
              <li>
                <p>In Label, enter <kbd>Loop Through Engagement
                    Action</kbd>, and then press Tab to automatically
                  populate the API name. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Get Engagement Actions</strong> as the
                  collection variable. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">First item to last item</strong> as the
                  direction.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e126 ">Loop</td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e132 ">
            <ol>
              <li>
                <p>In Label, enter <kbd>Loop Through Channel
                    Engagements</kbd>, and then press Tab to
                  automatically populate the API name. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Get Channel Engagements</strong> as the
                  collection variable. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">First item to last item</strong> as the
                  direction.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e126 ">Decision</td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e132 ">
            <ol>
              <li>
                <p>In Label, enter <kbd>Match Channel
                    Engagement</kbd>, and then press Tab to
                  automatically populate the API name. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Match</strong> and enter these details. </p>
                <ol>
                  <li>
                    <p>In Label and Outcome API name, enter
                      <kbd>Match</kbd>.
                    </p>
                  </li>

                  <li>
                    <p>Select <strong class="uicontrol">All Conditions Are Met
                        (AND)</strong> as the outcome. </p>
                  </li>

                  <li>
                    <p>Select <strong class="uicontrol">Engagement Action &gt; Channel
                        Engagement</strong> as the resource. </p>
                  </li>

                  <li>
                    <p>Select <strong class="uicontrol">Equals</strong> as the operator.
                    </p>
                  </li>

                  <li>
                    <p>Select <strong class="uicontrol">Channel Engagements &gt; Channel
                        Engagement Id</strong> as the value.</p>
                  </li>

                </ol>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e126 ">Add Prompt Instructions</td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e132 ">
            <ol>
              <li>
                <p>In Label, enter <kbd>Add Channel Engagement to
                    Prompt</kbd>, and then press Tab to automatically
                  populate the API name. </p>
              </li>

              <li>
                <p>In Prompt Instructions, enter <kbd>{ "Date"
                    "{!Loop_through_Each_Engagement_Action.ssot__EngagementDateTime__c}",
                    "Subject" :
                    "{!Loop_through_Channel_Engagements.ssot__Subject__c}"
                    },</kbd>. </p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e126 ">Add Prompt Instructions</td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d26854e132 ">
            <ol>
              <li>
                <p>In Label, enter <kbd>Add Ending Prompt</kbd>, and
                  then press Tab to automatically populate the API name. </p>
              </li>

              <li>
                <p>In Prompt Instructions, enter <kbd>]}.</kbd>.</p>
              </li>

            </ol>
          </td>

        </tr>
      </tbody>
    </table>

![Events and Activities Summarization flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_events_and_activities.png)