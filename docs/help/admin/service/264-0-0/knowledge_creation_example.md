---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 6d5dc189fd688bc4e827445e46f757c838b5863ee7ac00ac68e4bb5152c4565d
title: How To Use Einstein Knowledge Creation Responses Across Article Types
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/knowledge_creation_example.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.knowledge_creation_example.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: b7eb38aa19bcfdd37ac269010c37b88d9c5b6adf0c267ef58d1352a73aaa1023
description: To see how you can tailor your selection of response fields to different types of knowledge articles, take a look at a simple Wi-Fi troubleshooting scenario.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# How To Use Einstein Knowledge Creation Responses Across Article Types

To see how you can tailor your selection of response fields to different types of knowledge articles, take a look at a simple Wi-Fi troubleshooting scenario.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/images/icon_example.png)

Example

A service rep helps a customer troubleshoot and resolve an issue.

Service Rep: Hello, my name is Amanda with Tech Retailer. Thank you for being a valued customer! What can I assist you with today?

Customer: Hi, I’m having issues connecting to the internet- it's very slow and my wifi is patchy.

Service Rep: Sure I can help with that. Can you confirm the email associated with your account?

Customer: Sure! It’s nathalie@techretailer.com.

Service Rep: Great, thanks for confirming. For your wifi issue, I’ll need to get some more information. Do you have the router make and model?

Customer: Yes, it's SuperFast Router 100.

Service Rep: Great, thanks. To start off with, can you turn the router off then on again?

Customer: Hmm that didn’t work, it still isn’t working right.

Service Rep: Okay, please hold on while I check into this.

The service rep checks in the article recommendations component, but no relevant article exists. They found a knowledge gap! To get an answer to the customer’s issue, the service rep messages a peer, and their manager then waits. After they get an answer, they return to the customer.

Service Rep: Thank you for waiting! Can you check the software version in the settings section of our connected app?

Customer: Sure, it says version 1.1.1.

Service Rep: I see the issue, we recently released a new version 1.1.2 that fixes some of the bugs in the earlier version. To update to the latest version, go to updates and click download. Once the download is complete, you’ll need to restart the router.

Customer: Okay, it downloaded the new software version and I reset the router. It’s working perfectly!

Service Rep: That's great to hear! To avoid issues from outdated software, you can sign up for automatic updates from the Tech Retailer app. Go to settings and toggle on Auto Update.

Customer: Thanks, I toggled it on.

Service Rep: Is there anything else I can assist you with today?

Customer: No, that's all.

Service Rep: Okay, great. Thank you for choosing Tech Retailer!

While this service rep solved the customer’s issue, a problem still exists. Without a knowledge article to capture this process, other service reps don’t know how to help customers with the same issue. And to fill this knowledge gap, the service rep must manually write a knowledge draft, leading to lost time and longer wait queues for customers.

Instead, we can ask Einstein to draft a knowledge article based on information from the conversation transcript. Using the example conversation, see how Einstein tailors text for each available response type.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:50%">
          <col style="width:50%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Response Type</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">Example</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Question and Answer</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p dir="ltr">Q: What is the recommended solution if my internet connection is slow despite
                restarting the router?</p>
              <p style="margin-bottom:0;" dir="ltr">A: If restarting the router doesn't improve your internet speed, you can check
                the software version in the settings section of our connected app. Make sure to update to
                the latest version available to address potential issues.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Environment</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">This issue concerned wifi router model SuperFast 100 on software version
              1.1.1.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Issue</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">The user is experiencing slow internet connection and patchy WiFi.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Problem</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">The technical issue was outdated router software (1.1.1), causing connectivity issues.
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Process Steps</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <ol>
                <li dir="ltr">Update to the latest software version from settings in the Tech Retailer
                  app.</li>

                <li dir="ltr">Turn on Auto Update to automatically download new software versions in the
                  future.</li>

              </ol>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Resolution</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">The issue of slow internet and patchy WiFi was resolved by updating the router's
              software version. The customer downloaded the new version 1.1.2 and restarted the router,
              resulting in a perfectly working connection. To prevent future issues, the customer enabled
              automatic updates through the Tech Retailer app.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Root Cause</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">The software version 1.1.1 of the SuperFast Router 100 has unspecified bugs that are
              causing the connectivity issues.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Summary</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">The customer reports connectivity issues, and the service rep suggests
              restarting the router. When that doesn't solve the problem, the service rep checks
              the software version and recommends updating to the latest version. After updating
              and restarting the router, the issue is resolved. The service rep advises the
              customer to enable automatic updates to prevent future issues.</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Troubleshooting Steps</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Troubleshooting Steps:</p>
              <ol>
                <li>Verify Router Make and Model: Ask the customer for the router make and model. In this
                  case, the customer's router is the SuperFast Router 100.</li>
                <li> Power Cycle the Router: Instruct the customer to turn off the router and then turn it
                  back on again. This step helps in resolving minor connectivity issues.</li>
                <li> Check Software Version: Ask the customer to access the settings section of the
                  connected app and provide the software version. In this case, the customer's software
                  version is 1.1.1.</li>
                <li> Compare Software Version: Compare the customer's software version with the latest
                  available version. In this case, version 1.1.2 is the latest release.</li>
                <li> Update Software: Inform the customer about the availability of the latest software
                  version. Instruct them to navigate to the updates section in the app and initiate the
                  download of version 1.1.2.</li>
                <li> Restart the Router: Once the download is complete, advise the customer to restart the
                  router. This step ensures that the new software version is properly applied.</li>
                <li> Verify Connectivity: Ask the customer to test the internet connection and assess if
                  the issue has been resolved. If the problem persists, proceed to the next troubleshooting
                  step.</li>
                <li> Contact Customer Support: If the issue still persists, kindly inform the customer to
                  reach out to Tech Retailer's customer support for further assistance. Provide them with
                  the appropriate contact details or direct them to the support section of the app.</li>
              </ol>
              <p style="margin-bottom:0;">Remember, these troubleshooting steps are specific to the issue mentioned in the
                conversation and may not apply to all connectivity problems.</p>
            </td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Workaround</td>

            <td class="slds-cell-wrap" style="vertical-align:top;">A possible workaround for the slow internet and patchy wifi issue could be to
              restart the router. The service rep initially suggested turning the router off and
              on again as a troubleshooting step. While this didn't immediately resolve the issue,
              it is a common and simple workaround that may address connectivity issues for some
              users.</td>

          </tr>
        </tbody>
      </table>

Example text generated by OpenAI, GPT 3.5 Turbo, January 2024. AI-generated responses are unique, so your results can vary.

In this example, for a customer-facing help article, a Salesforce admin includes the issue, process steps, and resolution. After fact-checking and reviewing the Einstein draft by the service rep, we have an article like this one.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Update Your Router Software for Better Internet</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Issue: Slow internet connection and patchy WiFi. </p>
              <p>Problem: Outdated router software (1.1.1), causing connectivity issues.</p>
              <div>
                <p>Process Steps: </p>
                <ol>
                  <li>Update to the latest software version (1.1.2) from settings in the Tech Retailer app. </li>
                  <li>Then, restart the router. </li>
                  <li>Turn on Auto Update to automatically download new software versions in the
                    future.</li>
                </ol>
              </div>
              <p style="margin-bottom:0;">Resolution: Download the new software version (1.1.2), restart the router and check the
                internet connection. To prevent future issues, enable automatic updates. </p>
            </td>

          </tr>
        </tbody>
      </table>

For the same conversation, we can select a Knowledge record type focused on troubleshooting for service reps, which includes details like the issue, environment, problem, resolution, root cause, and troubleshooting steps. After fact-checking and reviewing the Einstein draft by the service rep, we have an article like this one.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:100%">
        </colgroup>
        <tbody>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">Update Router Software to Fix Internet Connection</td>

          </tr>
          <tr class="">
            <td class="slds-cell-wrap" style="vertical-align:top;">
              <p>Issue: The user is experiencing slow internet connection and patchy WiFi.
              </p>
              <p>Environment: This issue concerned wifi router model SuperFast 100 on
                software version (1.1.1).</p>
              <p> Problem: The technical issue was outdated router
                software (1.1.1), causing connectivity issues. </p>
              <p>Resolution: The issue of
                slow internet and patchy WiFi was resolved by updating the router's software
                version. The customer downloaded the new version (1.1.2) and restarted the router.
                To prevent future issues, the customer enabled automatic updates through the Tech
                Retailer app. </p>
              <p>Root Cause: The software version (1.1.1) has unspecified bugs
                that are causing the connectivity issues. </p>
              <p>Troubleshooting Steps:</p>
              <ol>
                <li> Verify Router Make and Model: Ask the customer for the router make and model.
                  Power Cycle the Router: Instruct the customer to turn off the router and then
                  turn it back on again. This step helps in resolving minor connectivity issues. </li>

                <li>Check Software Version: Ask the customer to access the settings section of the
                  connected app and provide the software version. </li>

                <li>Compare Software Version: Compare the customer's software version with the
                  latest available version.</li>

                <li>Update Software: Inform the customer about the availability of the latest
                  software version. Instruct them to navigate to the updates section in the app
                  and initiate the download of the newest version.</li>

                <li>Restart the Router: Once the download is complete, advise the customer to
                  restart the router. This step ensures that the new software version is properly
                  applied. </li>

                <li>Verify Connectivity: Ask the customer to test the internet connection and
                  assess if the issue has been resolved. If the problem persists, proceed to the
                  next troubleshooting step.</li>

                <li>Contact Customer Support: If the issue still persists, kindly inform the
                  customer to reach out to Tech Retailer's customer support for further
                  assistance. Provide them with the appropriate contact details or direct them to
                  the support section of the app.</li>

              </ol>
              <p style="margin-bottom:0;">Remember, these troubleshooting steps are specific to the issue mentioned in
                the conversation and may not apply to all connectivity problems. </p>
            </td>

          </tr>
        </tbody>
      </table>

With a few quick edits, you have a detailed knowledge article ready to add to your knowledge base.

#### See Also

- [Knowledge Fields for Einstein Knowledge Creation](https://help.salesforce.com/s/articleView?id=service.knowledge_creation_learn_knowledge_fields.htm&release=264.0.0&type=5 "Learn how field mapping and response types affect your article drafts.")
- [Einstein Knowledge Creation Response Glossary](https://help.salesforce.com/s/articleView?id=service.knowledge_creation_glossary.htm&release=264.0.0&type=5 "Get an overview of each mapping option for knowledge article creation.")