---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d253df8eaab0dd5cf55e0749314b4f6c01dcd130a008bbd1affbbbd257c4c0a
title: Personal Investment and Philanthropy Summarization
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/ec_personal_investment_and_philanthropy_summarization.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.ec_personal_investment_and_philanthropy_summarization.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 07c184175712166f0cfe57b6eb98ebdaedadefea790d63ed78e6977bc4ceb5d3
description: Use Flow Builder to create a summary for Alumni Engagement Metrics that describes the philanthropic contributions of an alumnus that are aligned with your institution's mission and goals.
products:
  - Education
release: "264"
---
# Personal Investment and Philanthropy Summarization

Use Flow Builder to create a summary for Alumni Engagement Metrics that describes the philanthropic contributions of an alumnus that are aligned with your institution's mission and goals.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small " summary="Required Editions"><caption>Required Editions</caption> <colgroup><col style="width:100%"></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong>, <strong>Performance</strong>, <strong>Unlimited</strong>, and <strong>Developer</strong> Editions with Education Cloud</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109697e74">User Permissions Needed</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109697e77">&nbsp;</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="User Permissions Needed" class="slds-cell-wrap" style="vertical-align:top;" headers="d109697e74 ">To configure Alumni Engagement Metrics:</td>

          <td data-label="" class="slds-cell-wrap" style="vertical-align:top;" headers="d109697e77 ">
            <p>Education Cloud Full Access </p>
            <p>AND </p>
            <p>Einstein for Education
              Cloud Access </p>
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
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109697e126">
            <p style="margin-bottom:0;">Element</p>
          </th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d109697e132">Configuration</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d109697e126 ">Start</td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d109697e132 ">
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
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d109697e126 ">Get Records</td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d109697e132 ">
            <ol>
              <li>
                <p>In Label, enter <kbd>Get Contact</kbd>, and then
                  press Tab to automatically populate the API name.</p>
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
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d109697e126 ">Add Prompt Instructions</td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d109697e132 ">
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
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d109697e126 ">Get Records</td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d109697e132 ">
            <ol>
              <li>
                <p>In Label, enter <kbd>Get Account Contact</kbd>,
                  and then press Tab to automatically populate the API name.
                </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Data Cloud Object</strong> as the data
                  source. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Default</strong> as the data space. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Account Contact</strong> as the object.
                </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">All Conditions Are Met (AND)</strong> as
                  the condition requirements. </p>
              </li>

              <li>
                <p>In Field, find and select
                  <strong class="uicontrol">ssot__IndividualId__c</strong>.
                </p>
              </li>

              <li>
                <p> Select <strong class="uicontrol">Equals</strong> as the operator. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Not Sorted</strong> as the sort order.
                </p>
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
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d109697e126 ">Get Records</td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d109697e132 ">
            <ol>
              <li>
                <p>In Label, enter <kbd>Get Gift Transactions</kbd>,
                  and then press Tab to automatically populate the API name.
                </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Data Cloud Object</strong> as the data
                  source. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Default</strong> as the data space. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">GiftTransaction</strong> as the object.
                </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">All Conditions Are Met (AND)</strong> as
                  the condition requirements. </p>
              </li>

              <li>
                <p>In Field, find and select
                  <strong class="uicontrol">ssot__DonorId__c</strong>.
                </p>
              </li>

              <li>
                <p> Select <strong class="uicontrol">Equals</strong> as the operator. </p>
              </li>

              <li>
                <p>In Value, select <strong class="uicontrol">Account Contact from
                    Get_Account_Contact &gt; ssot__AccountId__c</strong>.
                </p>
              </li>

              <li>
                <p>Click <strong class="uicontrol">Add Condition</strong>. </p>
              </li>

              <li>
                <p>In Field, find and select
                  <strong class="uicontrol">ssot__TransactionDate__c</strong>.
                </p>
              </li>

              <li>
                <p> Select <strong class="uicontrol">Greater Than or Equal</strong> as the
                  operator. </p>
              </li>

              <li>
                <p>In Value, select <strong class="uicontrol">CurrentYear</strong>. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Not Sorted</strong> as the sort order.
                </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">All records</strong>. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Automatically store all
                    fields</strong>.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d109697e126 ">Loop</td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d109697e132 ">
            <ol>
              <li>
                <p>In Label, enter <kbd>Loop through Gift
                    Transactions</kbd>. </p>
                <p>Press Tab to automatically populate the API name. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">Get Gift Transactions</strong> as the
                  collection variable. </p>
              </li>

              <li>
                <p>Select <strong class="uicontrol">First item to last item</strong>.</p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d109697e126 ">Add Prompt Instructions</td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d109697e132 ">
            <ol>
              <li>
                <p>In Label, enter <kbd>Add Gift Transaction to the
                    Prompt</kbd>, and then press Tab to automatically
                  create the API name.</p>
              </li>

              <li>
                <p>In Prompt Instructions, enter <kbd>{ "Description" :
                    "{!Loop_through_Gift_Transactions.ssot__Description__c}",
                    "Current Amount" :
                    "{!Loop_through_Gift_Transactions.ssot__CurrentAmount__c}",
                    "Gift Type":
                    "{!Loop_through_Gift_Transactions.ssot__GiftType__c}",
                    "Transaction Date":
                    "{!Loop_through_Gift_Transactions.ssot__TransactionDate__c}"
                    },</kbd>. </p>
              </li>

            </ol>
          </td>

        </tr>
        <tr class="">
          <td data-label="Element" class="slds-cell-wrap" style="vertical-align:top;" headers="d109697e126 ">Add Prompt Instructions</td>

          <td data-label="Configuration" class="slds-cell-wrap" style="vertical-align:top;" headers="d109697e132 ">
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

![Personal Investment and Philanthropy Summarization flow](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_cloud-264-0-0-production-enus/29514fb0-ff5e-4d16-ac3c-74c7395f55b9/education_cloud/images/ec_personal_investment_philanthropy.png)