---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f00c3764e144d2811b18a4e8123966adc30ac6758fd68a9b4deb34dff911e884
title: Public Health Command Center and Notifications Capabilities
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/service/264-0-0/vaccine_comm_cen_cap.md
canonical_url: https://help.salesforce.com/s/articleView?id=service.vaccine_comm_cen_cap.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 1da351615024b433de69cd15e8d14be49f5f20dfc182c3cb75cea0c3c020d71a
description: Command Center provides a view into the health status of communities, current inventory levels, and forecasts of potential vaccine needs. Curate accurate education and outreach campaigns to rapidly communicate with providers and people. Automate recurring communications to reduce the staff burden.
products:
  - Salesforce Platform
release: "264"
---
# Public Health Command Center and Notifications Capabilities

Command Center provides a view into the health status of communities, current inventory levels, and forecasts of potential vaccine needs. Curate accurate education and outreach campaigns to rapidly communicate with providers and people. Automate recurring communications to reduce the staff burden.

## PROVIDE VACCINE INFORMATION & UPDATES

Enable clinicians to access relevant information regarding vaccination education, vaccination strategy, distribution, updates, and reporting.

Technical Capability

Consider Salesforce Knowledge for internal and community users

Might require integration with a third-party content management system (CMS).

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11126e71">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11126e74">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d11126e71 ">
                  <ul>
                    <li>Health Cloud</li>

                    <li>Experience Cloud</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d11126e74 ">
                  <ul>
                    <li>Knowledge</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## VACCINE INFORMATION FOR COMMUNITY OR PUBLIC

Communicate key information around available vaccines, where to go for vaccination, and other relevant details for community members.

Technical Capability

You can use Experience Cloud and a knowledge base to publish content.

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11126e153">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11126e156">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d11126e153 ">
                  <ul>
                    <li>Health Cloud</li>

                    <li>Experience Cloud</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d11126e156 ">
                  <ul>
                    <li>Knowledge</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## VACCINE RECALL AND REMINDERS

Communicate vaccine recalls and reminders to patient cohorts based on filters such as vaccine batch or lot number. The COVID-19 vaccines being released require two administrations for optimal efficacy. Increasing outcomes through an effective reminder strategy is a key design consideration.

Variations

Departments of public health need communication from manufacturers if they’ve been allocating vaccines. Providers need this information in real time and any instructions for how to manage and coordinate when their patients are impacted. Consumers require notification.

Technical Capability

Consider how primary care electronic health records (EHR) and other clinical systems are integrated.

Use the EHR vaccination protocol and EHR immunization data model to support this requirement.

Use lot or batch numbers to identify patients that require a recall communication. Use SMS messaging and Marketing Cloud Engagement journeys to communicate with patients.

Without Marketing Cloud Engagement, other applications such as Twilio and custom batch automation might be required to deliver reminders and recall notifications.

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11126e253">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11126e256">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d11126e253 ">
                  <ul>
                    <li>Health Cloud</li>

                    <li>Marketing Cloud Engagement</li>

                    <li>MuleSoft</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d11126e256 ">
                  <ul>
                    <li>Social Studio</li>

                    <li>Email and Audience Studio</li>

                    <li>MuleSoft HL7/FhiR adaptors</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## MESSAGING VIA ALERTS

Enable citizens and providers to sign up for email alerts and SMS messaging alerts.

Technical Capability

Use the digital engagement platform for SMS messaging and templates or journeys in Marketing Cloud Engagement.

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11126e344">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11126e347">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d11126e344 ">
                  <ul>
                    <li>Health Cloud</li>

                    <li>Marketing Cloud Engagement</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d11126e347 ">
                  <ul>
                    <li>Social Studio</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## PUBLIC REGISTRATION AND OUTREACH CAMPAIGNS

Conduct marketing campaigns to promote and educate target patient cohorts as to the availability of the vaccine. Analyze and measure cohort prioritization for outcomes and uptake.

Technical Capability

Consider use of Care Programs associated with campaigns

Consider campaigns for simple campaign management.

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11126e429">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11126e432">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d11126e429 ">
                  <ul>
                    <li>Health Cloud</li>

                    <li>Marketing Cloud Engagement</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d11126e432 ">
                  <ul>
                    <li>Care Programs</li>

                    <li>Social Studio or Email Studio</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## POPULATION PRIORITIZATION AND ALLOCATION

Enable health authorities and equivalent entities to analyze and identify priority population groups so that communication strategies and resources (facilities staff, stock, and more) are managed accordingly.

Technical Capability

Consider leveraging Health Cloud capabilities to capture key data elements relating to patients including clinical assessments and related considerations and flows.

Consider Tableau and Salesforce Maps for data visualization.

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11126e518">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11126e521">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d11126e518 ">
                  <ul>
                    <li>CRM Analytics</li>

                    <li>Health Cloud</li>

                    <li>Tableau</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d11126e521 ">
                  <ul>
                    <li>Social Determinants</li>

                    <li>Tableau</li>

                    <li>Einstein</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## COMMUNITY HEALTH STATUS MONITORING

Ability to monitor people who have taken vaccinations and their outcomes, the ability to monitor people who have been tested and their outcomes, and the ability to monitor overall outcomes.

Variations

All stakeholders might be interested in outcomes: clinicians, departments of public health, private entities, and manufacturers. The primary consumers, however, are departments of public health for data collection and monitoring from which to make information publicly available.

Technical Capability

Health Cloud and Work.com, surveys and CRM Analytics for Health Cloud, or Work.com.

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11126e618">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11126e621">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d11126e618 ">
                  <ul>
                    <li>Health Cloud</li>

                    <li>Work.com</li>

                    <li>CRM Analytics for Health Cloud</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d11126e621 ">
                  <ul>
                    <li>CRM Analytics for Health Cloud or Work.com</li>

                    <li>Work.com Command Center</li>

                    <li>Surveys</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## TESTING AND VACCINATION SITE MANAGEMENT

Ability to catalog the capabilities of testing and vaccination sites, including locations, capacity, staff numbers, skills, and facility capability, such as an on-site laboratory.

Variations

Providers or pharmacies might need the ability to communicate and raise awareness that they’re offering vaccinations, and they may need to register. Departments of public health need to understand all the sites, especially if they’re centrally managing the vaccine supply allocations and communications.

Technical Capability

Consider using the Provider Data Model in Health Cloud.

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11126e718">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11126e721">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d11126e718 ">
                  <ul>
                    <li>Health Cloud</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d11126e721 ">
                  <ul>
                    <li>Provider Data Model and Provider Search</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

## VACCINATION INTELLIGENCE & ANALYTICS

Ability to analyze vaccination administration and outcomes data. This covers outcomes by location and social-economic data.

Technical Capability

Consider CRM Analytics for population visualization.

Consider Tableau and Salesforce Maps for data visualization.

Product and Feature Options

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
            <colgroup>
              <col style="width:50%">
              <col style="width:50%">
            </colgroup>
            <thead class="slds-text-title_caps ">
              <tr class="">
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11126e800">Products</th>
                <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d11126e803">Features</th>
              </tr>
            </thead>
            <tbody>
              <tr class="">
                <td data-label="Products" class="slds-cell-wrap" style="vertical-align:top;" headers="d11126e800 ">
                  <ul>
                    <li>Einstein</li>

                    <li>Tableau</li>

                  </ul>
                </td>

                <td data-label="Features" class="slds-cell-wrap" style="vertical-align:top;" headers="d11126e803 ">
                  <ul>
                    <li>Tableau</li>

                    <li>Einstein</li>

                  </ul>
                </td>

              </tr>
            </tbody>
          </table>

#### See Also

- [Vaccine Management Capabilities](https://help.salesforce.com/s/articleView?id=service.vaccine_mgt_capabilities.htm&release=264.0.0&type=5 "Vaccine management capabilities show you how Salesforce products and features are combined to expand your organization’s capabilities.")
- [Safety Cloud](https://help.salesforce.com/s/articleView?id=service.vaccine_mgt_overview.htm&release=264.0.0&type=5 "Safety Cloud helps organizations deliver safer in-person experiences for event staff, volunteers, and attendees.")
- [Vaccine Management Blueprint](https://help.salesforce.com/s/articleView?id=service.vaccine_mgt_blueprint.htm&release=264.0.0&type=5 "Get key product and industry information you can use to build vaccine management solutions.")
- [Vaccine Management Users](https://help.salesforce.com/s/articleView?id=service.vaccine_mgt_users.htm&release=264.0.0&type=5 "Depending on what role you play in vaccination, your needs are different.")