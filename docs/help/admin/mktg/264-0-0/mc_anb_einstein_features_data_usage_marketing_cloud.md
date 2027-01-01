---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 4c700481fbd56577d98e58dedb31ae4ac4656204b784b81bc28f4dfbbfa016b2
title: Einstein and Data Usage in Marketing Cloud Engagement
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_anb_einstein_features_data_usage_marketing_cloud.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_features_data_usage_marketing_cloud.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 006ef0193af35765ae0bc1e4bf4bcba6c5cfd19fd13f77d4aadc427302628557
description: Einstein is built on data. When using Marketing Cloud Engagement, review this table to understand the type of data used by Einstein features.
products:
  - Marketing
  - Marketing Cloud Intelligence
release: "264"
---
# Einstein and Data Usage in Marketing Cloud Engagement

Einstein is built on data. When using Marketing Cloud Engagement, review this table to understand the type of data used by Einstein features.

The table lists both the Customer Data that is used, which is data submitted by the Customer to our services as defined in our [Main Services Agreement (MSA)](https://www.salesforce.com/en-us/wp-content/uploads/sites/4/documents/legal/Salesforce_MSA.pdf), and the usage data that is used, which is data relating to users’ interactions with Salesforce. Data submitted to an Einstein feature may be used to train AI models, to improve your services and features, or to develop new features that you can access without additional cost.

The table also indicates which features use global models, which are models that look for aggregated trends across multiple Salesforce Customers. The Customer has control over whether their data contributes to global models. For more information on how to control how your data is used, see [Global Model Data Opt-In and Opt-Out](https://help.salesforce.com/s/articleView?id=mktg.mc_anb_einstein_sto_global_data_model.htm&release=264.0.0&type=5 "Einstein intelligence is built on data. The more data Einstein has, the more powerful the resulting predictions. Most organizations don’t have enough data to build their own models. To give you more meaningful predictive AI, Salesforce builds global predictive models that scan for aggregate, anonymous trends across many Salesforce customers. To protect your customer data, your account is opted out of the global data model by default.") for Marketing Cloud Engagement.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:18.181818181818183%">
        <col style="width:15.151515151515152%">
        <col style="width:36.36363636363637%">
        <col style="width:21.21212121212121%">
        <col style="width:9.090909090909092%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="text-align:left;vertical-align:bottom;" id="d49396e60">Cloud or Package</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:bottom;" id="d49396e63">Feature</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:bottom;" id="d49396e66">Data Used</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:bottom;" id="d49396e69">Generative AI Model Used</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:bottom;" id="d49396e72">Global Model Used</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Cloud or Package" class="slds-cell-wrap" rowspan="16" style="vertical-align:top;" headers="d49396e60 ">Einstein available in Marketing Cloud Engagement Corporate, Enterprise,
            and Enterprise + editions.</td>

          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e63 ">Subject Line Generation in Einstein Copy Insights and Content Builder</td>

          <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e66 ">Admin submitted brand identity and brand personalities. Marketing submitted key
            message.</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e69 ">Yes - OpenAI</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e72 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e63 ">Body Copy Generation in Einstein Copy Insights and Content Builder</td>

          <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e66 ">Admin submitted brand identity and brand personalities. Marketing submitted key
            message.</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e69 ">Yes - OpenAI</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e72 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e63 ">Send Time Optimization for Email</td>

          <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e66 ">Email Engagement (email sends, opens, clicks, unsubscribes, bounces, spam complaints),
            Customer sending pattern data and metadata, Email address (anonymized when using global
            models</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e69 ">No</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e72 ">Yes - optional</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e63 ">Send Time Optimization for Mobile</td>

          <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e66 ">App Engagement (Push, TapOpen, AppOpen, TimeInApp), Customer sending pattern data and
            metadata</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e69 ">No</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e72 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e63 ">Engagement Scoring for Email</td>

          <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e66 ">Email Engagement (email sends, opens, clicks, unsubscribes, bounces, spam complaints),
            Customer sending pattern data and metadata, User Retention and Subscription History,
            Subscriber web interaction events (view, search, profile, and purchase), customer-defined
            categorization thresholds, Email address (anonymized when using global models)</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e69 ">No</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e72 ">Yes - optional</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e63 ">Engagement Scoring for Mobile</td>

          <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e66 ">
            <p dir="ltr">App Engagement (Push, TapOpen, AppOpen, TimeInApp),</p>
            <p style="margin-bottom:0;" dir="ltr">Customer sending pattern data and metadata, customer-defined categorization
              thresholds</p>
          </td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e69 ">No</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e72 ">Yes - optional</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e63 ">Engagement Frequency</td>

          <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e66 ">Email Engagement (email sends, opens, clicks, unsubscribes, bounces, spam complaints),
            Customer sending pattern data and metadata, Subscriber ID</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e69 ">No</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e72 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e63 ">Product Recommendations (Email)</td>

          <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e66 ">Behavioral Data (pageviews, carts, conversions, categories, wishlists), recommendation
            engagement (recommendation views, clicks, carts, purchases), and User Attributes provided
            through Collect.js</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e69 ">No</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e72 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e63 ">Product Recommendations (Web)</td>

          <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e66 ">Behavioral Data (pageviews, carts, conversions, categories, wishlists), recommendation
            engagement (recommendation views, clicks, carts, purchases), and user attributes provided
            through Collect.js</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e69 ">No</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e72 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e63 ">Content Selection</td>

          <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e66 ">Email Engagement (email sends, opens/selections, clicks), optional start-end dates,
            optional simple rules that exclude assets based on meta-data or previous selections for
            subscribers.</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e69 ">No</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e72 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e63 ">Content Testing</td>

          <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e66 ">Email Engagement (email sends, opens, clicks)</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e69 ">No</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e72 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e63 ">Content Tagging</td>

          <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e66 ">Images</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e69 ">No</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e72 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e63 ">Subject Line Tester</td>

          <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e66 ">Email Engagement (email sends, opens, clicks, unsubscribes, bounces, spam complaints),
            subject lines</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e69 ">No</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e72 ">Yes - required</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e63 ">Copy Insights</td>

          <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e66 ">Email Engagement (email sends, opens, clicks, unsubscribes, bounces, spam complaints),
            subject lines</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e69 ">No</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e72 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e63 ">Messaging Insights</td>

          <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e66 ">Email Engagement (email sends, opens, clicks, unsubscribes, bounces, spam complaints),
            Customer sending pattern and campaign data and metadata (for example, batch sends, Journey
            Builder sends, Automation Studio sends, transactional sends, triggered sends, past, and
            future automations), subject lines</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e69 ">No</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e72 ">No</td>

        </tr>
        <tr class="">
          <td data-label="Feature" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e63 ">Einstein Metrics Guard</td>

          <td data-label="Data Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e66 ">Email Engagement (email sends, opens, clicks, unsubscribes, bounces, spam complaints),
            Customer sending pattern data and metadata</td>

          <td data-label="Generative AI Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e69 ">No</td>

          <td data-label="Global Model Used" class="slds-cell-wrap" style="vertical-align:top;" headers="d49396e72 ">No</td>

        </tr>
      </tbody>
    </table>