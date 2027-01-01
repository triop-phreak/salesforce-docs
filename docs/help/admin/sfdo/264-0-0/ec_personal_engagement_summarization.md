---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f1224ecb178cdcc105b93ee559dc53667cbbf80b8425e26735f7ea8e47fc528c
title: Personal Engagement Summarization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_personal_engagement_summarization.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_personal_engagement_summarization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 73ffe7a2f4f3cd2032374471017bbbcffa7667bc401d4afebc4a0cb3fe53d8e9
description: Use Flow Builder to create a summary for Alumni Engagement Metrics that describes interactive, meaningful, and informative communication with an alumnus that deepens alumni relationships with the institution.
products:
  - Education
release: "264"
---
# Personal Engagement Summarization

Use Flow Builder to create a summary for Alumni Engagement Metrics that describes interactive, meaningful, and informative communication with an alumnus that deepens alumni relationships with the institution.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28384e63">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28384e65">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e63 ">To configure Alumni Engagement Metrics: </td>
          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e65 ">
            <p>Education Cloud Full Access</p>
            <p>AND</p>
            <p>Einstein for Education Cloud Access </p>
            <p>AND
            </p>
            <p>Data Cloud Architect</p>
            <p>AND </p>
            <p style="margin-bottom:0;">Prompt Template Manager
            </p>
          </td>
        </tr>
      </tbody>
    </table>

Create a template-triggered prompt flow and add and configure these elements. See [Build a Flow](https://help.salesforce.com/s/articleview?id=platform.flow_build.htm&type=5).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:20%">
        <col style="width:80%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28384e96">
            <p style="margin-bottom:0;">Element</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d28384e101">Configuration</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e96 ">Start</td>
          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e101 ">
            <ol>
              <li>
                <p>Select <strong class="uicontrol">Automatic Inputs</strong> as the input type. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">Engagement Visualization Template Capability</strong> as the prompt template type.</p>
              </li>
            </ol>
          </td>
        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e96 ">Get Records</td>
          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e101 ">
            <ol>
              <li>
                <p>Enter <kbd>Get Contact</kbd> as the label, and then press Tab to automatically populate the API name. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">Salesforce Object</strong> as the data source. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">Contact</strong> as the object. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">All Conditions Are Met (AND)</strong> as the condition requirement. </p>
              </li>
              <li>
                <p>In Field, find and select <strong class="uicontrol">Id</strong>. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">Equals</strong> as the operator. </p>
              </li>
              <li>
                <p>In Value, select <strong class="uicontrol">$Input &gt; ContextRecord &gt; Contact ID</strong>. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">Only the first record</strong>. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">Automatically store all fields</strong>.</p>
              </li>
            </ol>
          </td>
        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e96 ">Add Prompt Instructions</td>
          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e101 ">
            <ol>
              <li>
                <p>Enter <kbd>Add Contact Name to the Prompt</kbd> as the label, and then press Tab to automatically populate the API name. </p>
              </li>
              <li>
                <p>In Prompt Instructions, enter <kbd>{ "Name" : "{!Get_Contact.Name}", "Details": [</kbd>.</p>
              </li>
            </ol>
          </td>
        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e96 ">Get Records</td>
          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e101 ">
            <ol>
              <li>
                <p>Enter <kbd>Get Engagement Actions</kbd> as the label, and then press Tab to automatically populate the API name. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">Data Cloud Object</strong> as the data source. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">default</strong> as the data space. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">Engagement Action</strong> as the object. </p>
              </li>
              <li>
                <p>Enter <kbd>1 AND 2 AND 3</kbd> as the condition logic. </p>
              </li>
              <li>
                <p>Set these conditions. </p>
                <ul>
                  <li>
                    <p>ssot__IndividualId__c Equals $Input &gt; ContextRecord &gt; Contact ID</p>
                  </li>
                  <li>
                    <p> ssot__EngagementCategory__c Equals CommunicationsCategory </p>
                  </li>
                  <li>
                    <p>ssot__EngagementDateTime__c Greater Than or Equal CurrentYear </p>
                  </li>
                </ul>

              </li>
              <li>
                <p>Select <strong class="uicontrol">All Records</strong>. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">Automatically store all fields</strong>.</p>
              </li>
            </ol>
          </td>
        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e96 ">Loop</td>
          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e101 ">
            <ol>
              <li>
                <p>Enter <kbd>Loop Through Engagement Actions</kbd> as the label, and then press Tab to automatically populate the API name. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">Get Engagement Actions</strong> as the collection variable. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">First item to last item</strong> as the direction.</p>
              </li>
            </ol>
          </td>
        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e96 ">Assignment</td>
          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e101 ">
            <ol>
              <li>
                <p>Enter <kbd>Set Channel Engagement Ids</kbd> as the label, and then press Tab to automatically populate the API name. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">ChannelEngagementIds</strong> as the variable. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">Add</strong> as the operator. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">Engagement Actions &gt; Channel Engagement</strong> as the value.</p>
              </li>
            </ol>
          </td>
        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e96 ">Get Records</td>
          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e101 ">
            <ol>
              <li>
                <p>Enter <kbd>Get Channel Engagements</kbd> as the label, and then press Tab to automatically populate the API name. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">Data Cloud Object</strong> as the data source. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">Default</strong> as the data space. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">Channel Engagement</strong> as the object. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">All Conditions Are Met (AND)</strong> as the condition requirement. </p>
              </li>
              <li>
                <p>In Field, find and select <strong class="uicontrol">ssot__Id__c</strong>. </p>
              </li>
              <li>
                <p> Select <strong class="uicontrol">In</strong> as the operator. </p>
              </li>
              <li>
                <p>In Value, find and select <strong class="uicontrol">ChannelEngagementIds</strong>. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">Not Sorted</strong> as the sort order. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">All Records</strong>. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">Automatically store all fields</strong>.</p>
              </li>
            </ol>
          </td>
        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e96 ">Loop</td>
          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e101 ">
            <ol>
              <li>
                <p>Enter <kbd>Loop Through Engagement Action</kbd> as the label, and then press Tab to automatically populate the API name. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">Get Engagement Actions</strong> as the collection variable. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">First item to last item</strong> as the direction.</p>
              </li>
            </ol>
          </td>
        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e96 ">Loop</td>
          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e101 ">
            <ol>
              <li>
                <p>Enter <kbd>Loop Through Channel Engagements</kbd> as the label, and then press Tab to automatically populate the API name. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">Get Channel Engagements</strong> as the collection variable. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">First item to last item</strong> as the direction.</p>
              </li>
            </ol>
          </td>
        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e96 ">Decision</td>
          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e101 ">
            <ol>
              <li>
                <p>Enter <kbd>Match Channel Engagement</kbd> as the label, and then press Tab to automatically populate the API name. </p>
              </li>
              <li>
                <p>Select <strong class="uicontrol">Match</strong> and enter details. </p>
                <ol>
                  <li>
                    <p>In Label and Outcome API name, enter <kbd>Match</kbd>. </p>
                  </li>
                  <li>
                    <p>Select <strong class="uicontrol">All Conditions Are Met (AND)</strong> as the outcome. </p>
                  </li>
                  <li>
                    <p>Select <strong class="uicontrol">Engagement Action &gt; Channel Engagement</strong> as the resource. </p>
                  </li>
                  <li>
                    <p>Select <strong class="uicontrol">Equals</strong> as the operator. </p>
                  </li>
                  <li>
                    <p>Select <strong class="uicontrol">Channel Engagements &gt; Channel Engagement Id</strong> as the value.</p>
                  </li>
                </ol>
              </li>
            </ol>
          </td>
        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e96 ">Add Prompt Instructions</td>
          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e101 ">
            <ol>
              <li>
                <p>Enter <kbd>Add Channel Engagement to Prompt</kbd> as the label, and then press Tab to automatically populate the API name. </p>
              </li>
              <li>
                <p>In Prompt Instructions, enter <kbd>{ "Date" "{!Loop_through_Each_Engagement_Action.ssot__EngagementDateTime__c}", "Subject" : "{!Loop_through_Channel_Engagements.ssot__Subject__c}" },</kbd>. </p>
              </li>
            </ol>
          </td>
        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e96 ">Add Prompt Instructions</td>
          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d28384e101 ">
            <ol>
              <li>
                <p>Enter <kbd>Add Ending Prompt</kbd> as the label, and then press Tab to automatically populate the API name. </p>
              </li>
              <li>
                <p>In Prompt Instructions, enter <kbd>]}.</kbd>.</p>
              </li>
            </ol>
          </td>
        </tr>
      </tbody>
    </table>

![Personal Engagement Summarization flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_personal_engagement.png)