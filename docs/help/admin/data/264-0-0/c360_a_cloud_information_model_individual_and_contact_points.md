---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: ac35b42767b101ded10b3f3ef6262632b01e6490b862d937cf377fbf74c6f4f3
title: "Customer 360 Data Model: Individual and Contact Points"
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/data/264-0-0/c360_a_cloud_information_model_individual_and_contact_points.md
canonical_url: https://help.salesforce.com/s/articleView?id=data.c360_a_cloud_information_model_individual_and_contact_points.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 263b5a96f794078fd58541e6d210fd213efe39bef848a17ac67613af127ae57e
description: When using the Customer 360 Data Model, Data 360 prepares a list of Salesforce-published objects, fields, metadata, and relationships to ensure consistency across applications and business processes. Individual and contact point objects are important concepts for successful and complete data streams.
products:
  - Data 360
release: "264"
---
# Customer 360 Data Model: Individual and Contact Points

When using the Customer 360 Data Model, Data 360 prepares a list of Salesforce-published objects, fields, metadata, and relationships to ensure consistency across applications and business processes. Individual and contact point objects are important concepts for successful and complete data streams.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184689e46">Object Type</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184689e49">What It Is</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d184689e52">Example</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e46 ">Individual</td>
            <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e49 ">
              <p style="margin-bottom:0;">A person, such as a consumer, patient, or business contact, and their identifying attributes.</p>
            </td>
            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e52 ">John Doe, born March 12, 1985, in San Francisco, California</td>
          </tr>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e46 ">Contact Point Email</td>
            <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e49 ">An individual's email address.</td>
            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e52 ">info@northerntrailoutfitters.com</td>
          </tr>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e46 ">Contact Point Phone</td>
            <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e49 ">An individual's phone number.</td>
            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e52 ">+1555123456</td>
          </tr>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e46 ">Contact Point Address</td>
            <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e49 ">An individual's mailing address.</td>
            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e52 ">123 Main St., Big City, CA 12345, USA</td>
          </tr>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e46 ">Contact Point App</td>
            <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e49 ">A software application associated with an individual and, optionally, a specific device.</td>
            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e52 ">Strava app on device iPhone-14 (A1B2C3)</td>
          </tr>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e46 ">Contact Point OTT Service</td>
            <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e49 ">
              <p style="margin-bottom:0;">An individual's account on an over-the-top (OTT) messaging or streaming service accessed through an internet-connected device.</p>
            </td>
            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e52 ">WhatsApp, Line, Netflix</td>
          </tr>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e46 ">Contact Point Social</td>
            <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e49 ">An individual's social media handle.</td>
            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e52 ">Twitter: @johndoe</td>
          </tr>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e46 ">Contact Point Digital Id</td>

            <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e49 ">An individual's digital identifier, such as a Google Advertising ID (GAID), Mobile Advertising ID (MAID), or Identifier for Advertisers (IDFA).</td>

            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e52 ">0aB1c234567defGHI</td>

          </tr>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e46 ">Party Identification</td>
            <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e49 ">Identifiers used to identify an individual.</td>
            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e52 ">Driver's license: D1234567</td>
          </tr>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e46 ">TelephoneNumber</td>
            <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e49 ">
              <p style="margin-bottom:0;">The customer-defined display format of a phone number. Use this object where customers view the number, such as in Profile API and Profile Views. Unlike Contact Point Phone, which stores an individual's phone number, Telephone Number stores the formatted number shown to customers.</p>
            </td>
            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e52 ">(555) 123-456</td>
          </tr>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e46 ">FormattedE164PhoneNumber</td>
            <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e49 ">An E.164-formatted phone number. Use this standardized value in back-end systems.</td>
            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e52 ">+1555123456</td>
          </tr>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e46 ">Country</td>
            <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e49 ">An ISO country code.</td>
            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e52 ">US, CA, IT, NZ, AU</td>
          </tr>
          <tr class="">
            <td data-label="Object Type" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e46 ">PhoneCountryCode</td>
            <td data-label="What It Is" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e49 ">An international dialing code.</td>
            <td data-label="Example" class="slds-cell-wrap" style="vertical-align:top;" headers="d184689e52 ">+1, +91</td>
          </tr>
        </tbody>
      </table>

## Individual ID

Imported data customer identifiers must be mapped to the Individual ID field to drive identity resolution behavior and to receive accurate data when creating data segments.

The Individual ID object is important to ensuring successful data in Data 360. When importing any customer information, it’s mapped to this object and remains consistent throughout the entire product.