---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: f4f432310674f0e04c7e58aed0bf4c4916f19c51d2f9632faa390df1694d0ea9
title: Input Features to Get Care Professional Recommendations
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/hc_admin_home_health_care_professional_recommendations_input_features.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.hc_admin_home_health_care_professional_recommendations_input_features.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 15110d7dbe5886f361cb709202daeffe03821819b4be2e60cfe32a058843e5af
description: Select input features from a set of calculated values. In Health Cloud, a service resource is a care professional.
products:
  - Health
release: "264"
---
# Input Features to Get Care Professional Recommendations

Select input features from a set of calculated values. In Health Cloud, a service resource is a care professional.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: Lightning Experience</td></tr><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;">Available in: <strong>Enterprise</strong> and <strong>Unlimited</strong> Editions</td></tr></tbody></table>

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
      <colgroup>
        <col style="width:50%">
        <col style="width:50%">
      </colgroup>
      <thead class="slds-text-title_caps ">
        <tr class="">
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d243179e67">Input Feature Label</th>
          <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d243179e70">Description</th>
        </tr>
      </thead>
      <tbody>
        <tr class="">
          <td data-label="Input Feature Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d243179e67 ">Average Duration of Service Appointments</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d243179e70 ">The average duration of appointments of a service resource.</td>

        </tr>
        <tr class="">
          <td data-label="Input Feature Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d243179e67 ">Missed Appointments</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d243179e70 ">
            <p>The number of appointments missed by a service resource. An appointment is
              considered a missed appointment if:</p>
            <ul>
              <li>The actual start time of the visit is greater than the scheduled start time, and
                the assigned resource changes after the scheduled start time, or</li>
              <li>The current time is greater than the scheduled end time of the visit, and the
                visit’s status is Scheduled or Canceled.</li>
            </ul>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input Feature Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d243179e67 ">Treatment Frequency by Age Category</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d243179e70 ">
            <p>The frequency of patients treated by a service resource for each age category. This
              treatment frequency is calculated by dividing the treatment count for an age
              category by the total treatment count for all the age categories.</p>
            <p>For example, a service resource has treated patients in these age categories:</p>
            <ul>
              <li>50-60 years: 20 times</li>

              <li>60-70 years: 54 times</li>

            </ul>
            <p style="margin-bottom:0;">The treatment frequency of patients of 50-60 years is 0.27.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input Feature Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d243179e67 ">Treatment Frequency by Allergy Intolerance</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d243179e70 ">
            <p>The frequency of each allergy intolerance treated by a service resource. This
              treatment frequency is calculated by dividing the treatment count for an allergy
              tolerance by the total treatment count for all the allergy intolerance types.</p>
            <p>For example, a service resource has treated patients with these three allergy
              intolerance types:</p>
            <ul>
              <li>Intolerance of dairy products: 78 times</li>

              <li>Intolerance of food additives: 24 times</li>

              <li>Intolerance of eggs: 40 times </li>

            </ul>
            <p style="margin-bottom:0;">The treatment frequency for patients with the intolerance of dairy products is
              0.55.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input Feature Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d243179e67 ">Treatment Frequency by Gender</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d243179e70 ">
            <p>The frequency of patients treated by a service resource for each gender. This
              treatment frequency is calculated by dividing the treatment count for a gender by
              the total treatment count for all the genders.</p>
            <p>For example, a service resource has treated patients with these three genders:</p>
            <ul>
              <li>Male: 66 times</li>

              <li>Female: 59 times</li>

              <li>Transgender: 17 times</li>

            </ul>
            <p style="margin-bottom:0;">The treatment frequency for male patients is 0.46.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input Feature Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d243179e67 ">Treatment Frequency by Health Condition</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d243179e70 ">
            <p>The frequency of each health condition treated by a service resource. This
              treatment frequency is calculated by dividing the treatment count for a health
              condition by the total treatment count for all the health conditions.</p>
            <p>For example, a service resource has treated patients with these three health
              conditions:</p>
            <ul>
              <li>Obesity: 93 times</li>

              <li>Osteoporosis: 72 times</li>

              <li>Arthritis: 55 times</li>

            </ul>
            <p style="margin-bottom:0;">The treatment frequency for patients suffering from obesity is 0.42.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input Feature Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d243179e67 ">Treatment Frequency by Marital Status</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d243179e70 ">
            <p>The frequency of patients treated by a service resource based on their marital
              status. This treatment frequency is calculated by dividing the treatment count for a
              marital status by the total treatment count for all the marital statuses.</p>
            <p>For example, a service resource has treated patients with these marital
              statuses:</p>
            <ul>
              <li>Unmarried: 78 times</li>

              <li>Married: 97 times</li>

            </ul>
            <p style="margin-bottom:0;">The treatment frequency for unmarried patients is 0.44.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input Feature Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d243179e67 ">Treatment Frequency by Postal Code</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d243179e70 ">
            <p>The frequency of patients treated by a service resource for each patient’s postal
              code. This treatment frequency is calculated by dividing the treatment count for a
              postal code by the total treatment count for all the postal codes.</p>
            <p>For example, a service resource has treated patients with these postal codes:</p>
            <ul>
              <li>94088: 215 times</li>

              <li>95088: 160 times</li>

              <li>95054: 167 times</li>

            </ul>
            <p style="margin-bottom:0;">The treatment frequency of patients residing in areas with the postal code of 94088
              is 0.39.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input Feature Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d243179e67 ">Treatment Frequency by Shift</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d243179e70 ">
            <p>The frequency of patients treated by a service resource for each shift. This
              treatment frequency is calculated by dividing the treatment count for a shift by the
              total treatment count for all the shifts.</p>
            <p>For example, a service resource has treated patients during these shifts:</p>
            <ul>
              <li>8 am to 5 pm: 40 times</li>

              <li>9 pm to 6 am: 28 times</li>

            </ul>
            <p style="margin-bottom:0;">The treatment frequency of patients in the 8 am to 5 pm shift is 0.59.</p>
          </td>

        </tr>
        <tr class="">
          <td data-label="Input Feature Label" class="slds-cell-wrap" style="vertical-align:top;" headers="d243179e67 ">Utilization Rate</td>

          <td data-label="Description" class="slds-cell-wrap" style="vertical-align:top;" headers="d243179e70 ">The percentage of working hours that a service resource spends handling
            appointments. This rate is calculated for each service appointment by dividing the
            availability of a service resource by the total availability and then calculating the
            average.</td>

        </tr>
      </tbody>
    </table>

#### See Also

- [Select Input Features to Get Accurate Predictions](https://help.salesforce.com/s/articleView?id=ind.configure_features.htm&type=5&language=en_US)