---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 83eb26227bb6d784261ea44c29bd990556ced2487ddf60d591f93272dd428c5b
title: Define Languages for Your Einstein Bot
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/bots_service_language_define.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.bots_service_language_define.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: bb416b7483ee371f6f7581e78ff4f1ea977c7b9f7324d3ac3ccd9c02f2369bec
description: Your global customers expect your bots to understand their native language. To know what your customers are saying, your bots must know how a language works. Bots use natural language understanding (NLU) and named entity recognition (NER) to understand language and local details such as dates, currency, or number formatting. Einstein Bots that use a specific language can better understand the customer and route them to the correct dialog.
products:
  - Service Cloud
  - Service Intelligence
release: "264"
---
# Define Languages for Your Einstein Bot

Your global customers expect your bots to understand their native language. To know what your customers are saying, your bots must know how a language works. Bots use natural language understanding (NLU) and named entity recognition (NER) to understand language and local details such as dates, currency, or number formatting. Einstein Bots that use a specific language can better understand the customer and route them to the correct dialog.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=service.einstein_service_intro.htm&amp;language=en_US" target="_blank">View supported editions</a>.</td></tr></tbody></table>

You can build Einstein Bots for one language or multiple languages. You must define at least one primary language for each Einstein Bot on the Bot Overview page. See [Set or Update a Bot Primary Language](https://help.salesforce.com/s/articleView?id=service.bots_service_language.htm&release=264.0.0&type=5 "Every Einstein Bot requires a primary language to be able to understand your end users. Defining a bot primary language helps with natural language processing (NLP) and named entity recognition (NER).") and [Add or Remove a Secondary Bot Language](https://help.salesforce.com/s/articleView?id=service.bots_service_language_secondary.htm&release=264.0.0&type=5 "Create secondary languages to your existing bots.").

To view and edit language-specific data in the Bot Builder, you must enable the language in Language Settings, activate it in Translation Workbench, and add it to Conversation Languages on the Bot Overview page. Then you can add or edit dialog translations on the Dialog Translations tab. To quickly translate a dialog to a different language, select dialog steps, and then click **Translate Selected**.

![Dialog Translation tab with dialog steps selected for translation to French](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/support_intelligence/images/bots/bots_service_multilang_example.png)

Multi-language bots share dialog logic and deliver dialog translations to your end user. To show language choices at the beginning of the conversation so the end user can select their conversation language, create a question dialog step that offers each language as a static choice. See [Set a Bot Conversation Language](https://help.salesforce.com/s/articleView?id=service.bots_service_language_set.htm&release=264.0.0&type=5 "You can easily define a bot conversation language at the beginning of the conversation. End users can then select their preferred language and switch to the translated text. You can also set the preferred language variable using browser information or based on a URL.").

To ensure that a bot respects rule conditions in multiple languages, on Rule dialog steps, use the OR condition requirements to specify text value conditions in each language.

Multi-language bots have one F1 score on the Model Management page. You can download the data and filter metrics by language.

In multi-language bots, dialogs assigned to the Bot Options Menu only show in the primary language.

Some bot templates and blocks support multiple languages. For more details on language support for a system template, see [Explore Einstein Bot System Templates](https://help.salesforce.com/s/articleView?id=service.bots_service_template_directory.htm&release=264.0.0&type=5 "Learn about bot templates designed for specific clouds and use cases.").

## Supported Languages

Einstein Bots supports right-to-left languages in the Bot Builder based on the language you specify in your personal settings.

To access all of the languages that Einstein Bots supports, see [Salesforce supported languages](https://help.salesforce.com/s/articleView?id=xcloud.faq_getstart_what_languages_does.htm&type=5&language=en_US). Where necessary, [enable end-user and platform-only languages](https://help.salesforce.com/s/articleView?id=xcloud.admin_select_languages_for_your_org.htm&type=5&language=en_US) on the Language Settings page in Setup.

Languages that are supported by the original intent model must have at least 20 or 50 utterances per intent.

For some languages, named entity recognition (NER) is partially supported only for phone number and currency.

- Phone numbers are recognized only when numbers are written in Arabic numerals (0-9).
- Currency is recognized only when the currency code is written in English letters (A-Z) and the numbers are written in Arabic numerals (0-9). Some languages recognize English currency names with or without the currency code (dinar, euro, rial, riyal, rupee).

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:20%">
          <col style="width:20%">
          <col style="width:40%">
          <col style="width:20%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49991e156">Language</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49991e159">Intent Model Support</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49991e162">NER Support</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d49991e165">Beta Service</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">
              <p>Arabic</p>
              <p style="margin-bottom:0;">(supported in the Bot Builder and Enhanced Chat channels
                only)</p>
            </td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">Full support for date, time, currency, number, and phone number.</td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Bangla / Bengali</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">Full support for date, time, currency, and number.</td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Bulgarian</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">Full support for date, time, currency, and number.</td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Catalan</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">Full support for date, time, currency, and number.</td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Chinese (Simplified)</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">
              <ul>
                <li>Cross-Lingual</li>

                <li>Original </li>

              </ul>
            </td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Chinese (Traditional)</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">
              <ul>
                <li>Cross-Lingual</li>

                <li>Original </li>

              </ul>
            </td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Croatian</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">
              <ul>
                <li>Full support for date, time, and number.</li>

                <li>Partial support for currency and phone number.</li>

              </ul>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Czech</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">
              <ul>
                <li>Full support for date, time, and number.</li>

                <li>Partial support for currency.</li>

              </ul>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Danish</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">
              <ul>
                <li>Cross-Lingual</li>

                <li>Original</li>

              </ul>
            </td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Dutch</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">
              <ul>
                <li>Cross-Lingual</li>

                <li>Original</li>

              </ul>
            </td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">English</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">
              <ul>
                <li>Cross-Lingual</li>

                <li>Original</li>

              </ul>
            </td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">English (UK)</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">
              <ul>
                <li>Cross-Lingual</li>

                <li>Original</li>

              </ul>
            </td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Estonian</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">
              <ul>
                <li>Full support for date, time, and number.</li>

                <li>Partial support for currency.</li>

              </ul>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Finnish</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">
              <ul>
                <li>Full support for number.</li>

                <li>Partial support for date, time, currency, and phone
                  number.</li>

              </ul>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">French</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">
              <ul>
                <li>Cross-Lingual</li>

                <li>Original</li>

              </ul>
            </td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Georgian</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">Full support for date, time, currency, and number.</td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">German</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">
              <ul>
                <li>Cross-Lingual</li>

                <li>Original</li>

              </ul>
            </td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 "><a name="bots_service_language_define__ul_dt5_vzy_vcc"><!-- --></a>
              <ul id="bots_service_language_define__ul_dt5_vzy_vcc">
                <li>
                  <p>Full support for time, currency, and number.</p>
                </li>

                <li>Partial support for date.</li>

              </ul>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Greek</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">
              <ul>
                <li>Full support for date, time, and number.</li>

                <li>Partial support for currency and phone number.</li>

              </ul>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">
              <p>Hebrew</p>
              <p style="margin-bottom:0;">(supported in the Bot Builder and Enhanced Chat channels
                only)</p>
            </td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">Full support for date, time, currency, and number.</td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Hindi</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">
              <ul>
                <li>Full support for date, time, and phone number.</li>

                <li>Partial support for currency, and number.</li>

              </ul>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Irish</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">Full support for date, time, currency, and number.</td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Italian</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">
              <ul>
                <li>Cross-Lingual</li>

                <li>Original</li>

              </ul>
            </td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">
              <ul>
                <li>Full support for time, currency, and number.</li>

                <li>Partial support for date.</li>

              </ul>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Japanese</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">
              <ul>
                <li>Cross-Lingual</li>

                <li>Original</li>

              </ul>
            </td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Korean</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">
              <ul>
                <li>Cross-Lingual</li>

                <li>Original</li>

              </ul>
            </td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Latvian</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">
              <ul>
                <li>Full support for time and phone number.</li>

                <li>Partial support for date, number, and currency.</li>

              </ul>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Lithuanian</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">
              <ul>
                <li>Full support for time and phone number.</li>

                <li>Partial support for date, number, and currency.</li>

              </ul>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Malayalam</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">Full support for date, time, and number.</td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Norwegian</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">
              <ul>
                <li>Full support for time and phone number.</li>

                <li>Partial support for date, number, and currency.</li>

              </ul>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Polish</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">
              <ul>
                <li>Full support for date, time, and phone number.</li>

                <li>Partial support for number and currency.</li>

              </ul>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Portuguese (Brazil)</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">
              <ul>
                <li>Cross-Lingual</li>

                <li>Original</li>

              </ul>
            </td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Portuguese (Europe)</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">
              <ul>
                <li>Cross-Lingual</li>

                <li>Original</li>

              </ul>
            </td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Romanian</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">
              <p style="margin-bottom:0;">Full support for date, time, currency, and number.</p>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Russian</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">
              <ul>
                <li>Cross Lingual</li>

                <li>Original</li>

              </ul>
            </td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Slovak</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">
              <ul>
                <li>Full support for date, time, and number.</li>

                <li>Partial support for currency.</li>

              </ul>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Spanish</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">
              <ul>
                <li>Cross-Lingual</li>

                <li>Original</li>

              </ul>
            </td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Spanish (Mexico)</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">
              <ul>
                <li>Cross-Lingual</li>

                <li>Original</li>

              </ul>
            </td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Swedish</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">
              <ul>
                <li>Cross-Lingual</li>

                <li>Original</li>

              </ul>
            </td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Tagalog</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">
              <ul>
                <li>Full support for date, time, and phone number.</li>

                <li>Partial support for number.</li>

              </ul>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Tamil</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">
              <ul>
                <li>Full support for date, time, and number.</li>

                <li>Partial support for currency.</li>

              </ul>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Telugu</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">Full support for date, time, and number.</td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Thai</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">
              <ul>
                <li>Full support for number and phone number.</li>

                <li>Partial support for date, time, and currency.</li>

              </ul>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Turkish</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">
              <ul>
                <li>Full support for date, time, and phone number.</li>

                <li>Partial support for number and currency.</li>

              </ul>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span></td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Ukrainian</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 ">
              <ul>
                <li>Full support for date, time, and number.</li>

                <li>Partial support for currency.</li>

              </ul>
            </td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">
              <span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span>
            </td>

          </tr>
          <tr class="">
            <td data-label="Language" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e156 ">Vietnamese</td>

            <td data-label="Intent Model Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e159 ">Cross-Lingual</td>

            <td data-label="NER Support" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e162 "><span style="vertical-align:text-bottom;display:inline-block;"><img style="margin-bottom:0;" src="https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-service-support_intelligence-264-0-0-production-enus/df6f539c-b2f1-454f-96c8-c132a9005e49/resources-global/_corporate/images/checkmark.png" alt="Checkmark"></span></td>

            <td data-label="Beta Service" class="slds-cell-wrap" style="vertical-align:top;" headers="d49991e165 ">&nbsp;</td>

          </tr>
        </tbody>
      </table>

Support for some languages in Einstein Bots is a Beta Service. Customer may opt to try such Beta Service in its sole discretion. Any use of the Beta Service is subject to the applicable Beta Services Terms provided at [Agreements and Terms](https://www.salesforce.com/company/legal/agreements/).

- **[Set or Update a Bot Primary Language](https://help.salesforce.com/s/articleView?id=service.bots_service_language.htm&release=264.0.0&type=5)**  
    Every Einstein Bot requires a primary language to be able to understand your end users. Defining a bot primary language helps with natural language processing (NLP) and named entity recognition (NER).
- **[Add or Remove a Secondary Bot Language](https://help.salesforce.com/s/articleView?id=service.bots_service_language_secondary.htm&release=264.0.0&type=5)**  
    Create secondary languages to your existing bots.
- **[Manage Secondary Language Translations](https://help.salesforce.com/s/articleView?id=service.bots_service_language_translations.htm&release=264.0.0&type=5)**  
    Edit bot translations directly in each bot dialog.
- **[Set a Bot Conversation Language](https://help.salesforce.com/s/articleView?id=service.bots_service_language_set.htm&release=264.0.0&type=5)**  
    You can easily define a bot conversation language at the beginning of the conversation. End users can then select their preferred language and switch to the translated text. You can also set the preferred language variable using browser information or based on a URL.