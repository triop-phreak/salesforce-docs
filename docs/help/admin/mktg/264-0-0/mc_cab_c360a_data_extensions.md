---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 3aa4809500d9eb780637f59f69adc15310747cc89359c79230107cd7865dcb87
title: Data Extensions for Data 360
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/mktg/264-0-0/mc_cab_c360a_data_extensions.md
canonical_url: https://help.salesforce.com/s/articleView?id=mktg.mc_cab_c360a_data_extensions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 88c93bcb59feee74d1223e9d6072341ec20e1064bf2c6d05aa2721bccbcc2862
description: The Data 360 activation workflow creates audiences in Marketing Cloud Engagement as Sendable Data Extensions.
products:
  - Marketing
  - Marketing Cloud Engagement
release: "264"
---
# Data Extensions for Data 360

The Data 360 activation workflow creates audiences in Marketing Cloud Engagement as Sendable Data Extensions.

When you use the Data 360 activation workflow, you have two options to activate audiences to Marketing Cloud Engagement.

- Activate on Individuals: Activate an audience with individual records only because they were sourced from Marketing Cloud Engagement or other systems that sent data to Data 360. There’s no enrichment of data that’s combined from other matched records.
- Activate on Unified Individuals: Activate an audience with unified individual data from Marketing Cloud Engagement or other systems that sent data to Data 360. Unified individual records in these audiences include an enriched dataset from the combined, merged individual records.

Both activation selection choices create the audience in Marketing Cloud Engagement as a Sendable Data Extension in the Shared Data Extension folder in Contact Builder. Activation audiences get refreshed based on the publishing schedule designated within Data 360. Every audience refresh performs a full overwrite of the previously published version.

## Data Extension Integration

The Sendable Data Extension for individual and unified individual based audiences contains the following attributes and relationships.

Subscriber Relationship: Individual-Id relates to Subscriber on Subscriber Key

Included Attributes:

- Individual-Id
- ContactPointEmailAddress (email)
- ContactPointPhoneNumber (phone E164 formatted)
- ContactPointPhoneCode (locale)
- Any additional attributes selected by the user in Data 360 at Activation (optional)

Integration Considerations:

- In Data 360 data modeling, the Marketing Cloud Engagement Subscriber Key field from Marketing Cloud Engagement is mapped to the Individual-Id field in Data 360.
- When you activate an audience from unified individual records, Data 360 activates one row in the Sendable Data Extension for each unified individual. To determine the Individual-Id that is mapped from the Marketing Cloud Engagement Subscriber Key to send for the unified record, Data 360 selects the Individual-Id that is associated with the lowest system-generated Marketing Cloud Engagement SubscriberID. This record is used as a proxy to determine the oldest record.
- If unified individuals in Data 360 include matched individuals from Marketing Cloud Engagement, the Individual-Id selection process defers to the records originally sourced from Marketing Cloud Engagement. So the marketer maintains the consent, subscription, and consent signals already stored in Marketing Cloud Engagement.
- If unified individuals in Data 360 don't include matched individuals sourced from Marketing Cloud Engagement, but do contain matched individuals sourced from other systems, then those non-Marketing Cloud Engagement records can be activated as new contacts in Marketing Cloud Engagement. Data 360 selects the Individual-Id that is associated with the lowest contact point email ID or phone ID if an email ID isn't included. Users are required to obtain prior consent for contacts to receive marketing communications.
- Data 360 activated on unified individuals can contain a combination of both individual records originally sourced from Marketing Cloud Engagement and records originally sourced from other systems.
- The activation workflow doesn't set a length limit on text fields.

## Data Extension Unified Individual Publishing Scenarios

These scenarios show how Data 360 publishes a single row for unified individuals. The information is based on enriched data sent to Data 360 from Marketing Cloud Engagement and other data sources.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6041e172">Scenario</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6041e175">Activation Output to Marketing Cloud Engagement Data Extension</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d6041e178"><span>Data 360</span> Selection Criteria</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d6041e172 ">Unified Individual has emails and phone numbers from Marketing Cloud Engagement
              only.</td>

            <td data-label="Activation Output to Marketing Cloud Engagement Data Extension" class="slds-cell-wrap" style="vertical-align:top;" headers="d6041e175 ">
              <p>Schema:</p>
              <ul>
                <li>&lt;individual id&gt; marked as sendable field</li>

                <li>&lt;email&gt;</li>

                <li>&lt;phone&gt;</li>

                <li>&lt;phonecountrycode&gt; as locale datatype</li>

              </ul>
              <p style="margin-bottom:0;"><strong>Output:</strong> one row with email subscriber key, email, phone, phone country
                code</p>
            </td>

            <td data-label="Data 360 Selection Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d6041e178 ">
              <p><span>Data 360</span> selects the subscriber key and email of the lowest
                alpha-numerical subscriber ID from all the subscriber IDs associated with the
                contact point emails.</p>
              <p style="margin-bottom:0;"><span>Data 360</span> selects the phone of the lowest alpha-numerical
                subscriber ID from all the subscriber IDs associated with the contact point
                phones.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d6041e172 ">Unified Individual has emails from Marketing Cloud Engagement only.</td>

            <td data-label="Activation Output to Marketing Cloud Engagement Data Extension" class="slds-cell-wrap" style="vertical-align:top;" headers="d6041e175 ">
              <p>Schema:</p>
              <ul>
                <li>&lt;individual id&gt; marked as sendable field</li>

                <li>&lt;email&gt;</li>

                <li>&lt;phone&gt;</li>

                <li>&lt;phonecountrycode&gt; as locale datatype</li>

              </ul>
              <p style="margin-bottom:0;"><strong>Output:</strong> one row with email subscriber key, email</p>
            </td>

            <td data-label="Data 360 Selection Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d6041e178 "><span>Data 360</span> selects the subscriber key and email of the
              lowest alpha-numerical subscriber ID from all the subscriber IDs associated with the
              contact point emails.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d6041e172 ">Unified Individual has phone numbers from Marketing Cloud Engagement
              only.</td>

            <td data-label="Activation Output to Marketing Cloud Engagement Data Extension" class="slds-cell-wrap" style="vertical-align:top;" headers="d6041e175 ">
              <p>Schema:</p>
              <ul>
                <li>&lt;individual id&gt; marked as sendable field</li>

                <li>&lt;email&gt;</li>

                <li>&lt;phone&gt;</li>

                <li>&lt;phonecountrycode&gt; as locale datatype</li>

              </ul>
              <p style="margin-bottom:0;"><strong>Output:</strong> one row with email subscriber key, phone, phone country code</p>
            </td>

            <td data-label="Data 360 Selection Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d6041e178 "><span>Data 360</span> selects the subscriber key and phone of the
              lowest alpha-numerical subscriber ID from all the subscriber IDs associated with the
              contact point phones.</td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d6041e172 ">Unified Individual has emails and phone numbers from Marketing Cloud Engagement
              and CRM.</td>

            <td data-label="Activation Output to Marketing Cloud Engagement Data Extension" class="slds-cell-wrap" style="vertical-align:top;" headers="d6041e175 ">
              <p>Schema:</p>
              <ul>
                <li>&lt;individual id&gt; marked as sendable field</li>

                <li>&lt;email&gt;</li>

                <li>&lt;phone&gt;</li>

                <li>&lt;phonecountrycode&gt; as locale datatype</li>

              </ul>
              <p style="margin-bottom:0;"><strong>Output:</strong> one row with email subscriber key, email, phone, phone country
                code</p>
            </td>

            <td data-label="Data 360 Selection Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d6041e178 ">
              <p><span>Data 360</span> selects the subscriber key and email of the lowest
                alpha-numerical subscriber ID from all the subscriber IDs associated with the MC
                contact point emails.</p>
              <p style="margin-bottom:0;"><span>Data 360</span> selects the phone of the lowest numerical
                subscriber ID from all the subscriber IDs associated with the MC contact point
                phones.</p>
            </td>

          </tr>
          <tr class="">
            <td data-label="Scenario" class="slds-cell-wrap" style="vertical-align:top;" headers="d6041e172 ">Unified Individual has emails and phone numbers from non-Marketing Cloud
              Engagement sources only.</td>

            <td data-label="Activation Output to Marketing Cloud Engagement Data Extension" class="slds-cell-wrap" style="vertical-align:top;" headers="d6041e175 ">
              <p>Schema:</p>
              <ul>
                <li>&lt;individual id&gt; marked as sendable field</li>

                <li>&lt;email&gt;</li>

                <li>&lt;phone&gt;</li>

                <li>&lt;phonecountrycode&gt; as locale datatype</li>

              </ul>
              <p style="margin-bottom:0;"><strong>Output:</strong> one row with individual id, email, phone, phone country code</p>
            </td>

            <td data-label="Data 360 Selection Criteria" class="slds-cell-wrap" style="vertical-align:top;" headers="d6041e178 ">
              <p><span>Data 360</span> selects the individual id and email of the lowest
                Individual ID from all the Individual IDs associated with the contact point
                emails.</p>
              <p style="margin-bottom:0;"><span>Data 360</span> selects the phone of the lowest individual ID from
                all the individual IDs associated with the contact point phones.</p>
            </td>

          </tr>
        </tbody>
      </table>

## Personalization Considerations

Consider the Marketing Cloud Engagement messaging personalization strategy and setup for content used with activated Data 360. Include personalization strings or AMPscript lookup functions that depend on specific column names in the Data 360 Sendable Data Extension.

Marketing Cloud Engagement data is mapped into Data 360 entity objects. These entities are referred to as Data Model Objects (DMO) in Data 360. These DMOs are intended to be part of an application-agnostic data model, so note that Marketing Cloud Engagement could be one of several source systems mapping to the same entities and related fields. The field name for an attribute mapped from Marketing Cloud Engagement to Data 360 doesn’t always automatically return to Marketing Cloud Engagement in an activated Data 360 audience with the same column label in the Sendable Data Extension.

![Example](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-mktg-mc_contact_data-264-0-0-production-enus/e08530f8-cc78-41c0-b86e-a9fa9d0681e6/images/icon_example.png)

Example A Data 360 DMO target of Individual.FirstName has separate source system mappings of attributes labeled FName from Marketing Cloud Engagement and First\_Name from AWS S3. For a Data 360 activation to Engagement, Data 360 appends the attribute FirstName as a column in the Sendable Data Extension. An existing Engagement email that’s configured with a personalization string %%FName%% doesn’t use the value that is returned for the attribute in the Data 360 labeled FirstName.

For these types of messaging personalization scenarios that depend on specific column names for the Sendable Data Extension target, consider these options.

- To reflect the Data 360 DMO label names that are returned in the Data 360 activation, modify any personalization strings or AMPscript lookup functions in content assets. Use this option when there isn’t a significant amount of pre-existing content referencing the original column or label name.
- Create and establish custom fields in the appropriate Data 360 CIM entity (DMO) and map the respective Marketing Cloud Engagement fields in user setup. After they’re mapped into Data 360, select any custom fields needed for Marketing Cloud Engagement messaging or content personalization as an appendable attribute in the Data 360 Activation workflow.