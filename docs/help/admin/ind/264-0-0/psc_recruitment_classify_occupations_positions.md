---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 37b45dd154c557940f996274a3cff8365e7cfa3e5291d48ac5ac1c17f71c5521
title: Classify Occupations and Positions
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/psc_recruitment_classify_occupations_positions.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.psc_recruitment_classify_occupations_positions.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: ef39b4ecde8d8985e380338a441ee9970f4c5df87598442163cae39e70987a2d
description: Use the Talent Recruitment Management data model to streamline how you classify occupations and positions in your organization. For a position, specify the competency and qualification requirements to efficiently identify the qualified candidates and ensure compliance.
products:
  - Public Sector
release: "264"
---
# Classify Occupations and Positions

Use the Talent Recruitment Management data model to streamline how you classify occupations and positions in your organization. For a position, specify the competency and qualification requirements to efficiently identify the qualified candidates and ensure compliance.

### Required Editions

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small edition"><colgroup><col></colgroup><tbody><tr class=""><td class="slds-cell-wrap" style="vertical-align:top;"><a href="https://help.salesforce.com/s/articleView?id=ind.psc_supported_editions.htm&amp;release=264.0.0&amp;type=5" title="Learn about the editions, user interfaces, and add-ons that support Public Sector.">View supported product editions</a>.</td></tr></tbody></table>

The Talent Recruitment Management data model includes objects for you to capture information about the competencies, occupation groups, occupations, positions, pay grades, and qualifications, and define the relationships between them.

<table class="slds-table slds-table_bordered slds-max-medium-table_stacked slds-m-bottom_small ">
        <colgroup>
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
          <col style="width:33.33333333333333%">
        </colgroup>
        <thead class="slds-text-title_caps ">
          <tr class="">
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39532e68">object</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39532e71">description</th>
            <th scope="col" class="slds-cell-wrap" style="vertical-align:top;" id="d39532e74">examples</th>
          </tr>
        </thead>
        <tbody>
          <tr class="">
            <td data-label="object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e68 ">Occupation Group</td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e71 ">A broad category of related occupations that require similar functions, skills,
              or equipment.</td>

            <td data-label="examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e74 ">Professional and Administrative Occupations in Accounting, Auditing, and
              Budgeting </td>

          </tr>
          <tr class="">
            <td data-label="object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e68 ">Occupation</td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e71 ">A category of work that requires similar skills, knowledge, or qualifications
              in a specialized field.</td>

            <td data-label="examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e74 ">
              <ul>
                <li>Accounting</li>

                <li>Auditing</li>

                <li>Budget Analysis</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e68 ">Position</td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e71 ">A functional role in an occupation that has specific duties and
              responsibilities, and requires specific skills and qualifications.</td>

            <td data-label="examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e74 ">
              <ul>
                <li>Accountant</li>

                <li>Accounting Officer</li>

                <li>Financial Auditor</li>

                <li>Performance Auditor</li>

              </ul>
            </td>

          </tr>
          <tr class="">
            <td data-label="object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e68 ">Pay Grade</td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e71 ">A pay band or salary range for a set of positions that have similar
              responsibilities and require similar competencies.</td>

            <td data-label="examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e74 ">The US federal government classifies positions into the grades (GS1 to GS15) in
              the General Schedule. </td>

          </tr>
          <tr class="">
            <td data-label="object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e68 ">Pay Grade Step</td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e71 ">A pay increase within a pay grade.</td>

            <td data-label="examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e74 ">Each grade in the General Schedule has approximately ten steps. Each step
              represents a 3% increase in pay.</td>

          </tr>
          <tr class="">
            <td data-label="object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e68 ">Pay Grade Step Location</td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e71 ">A pay increase within a pay grade that applies to a particular
              location.</td>

            <td data-label="examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e74 ">Pay steps can vary from one region to another to match the differences in cost
              of living.</td>

          </tr>
          <tr class="">
            <td data-label="object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e68 ">Job Position</td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e71 ">A specific instance of a position in your organization held by an individual
              employee.</td>

            <td data-label="examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e74 ">A Financial Auditor in the Public Welfare department.</td>

          </tr>
          <tr class="">
            <td data-label="object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e68 ">Position Pay Grade</td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e71 ">Matches a position with a pay grade. </td>

            <td data-label="examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e74 ">-</td>

          </tr>
          <tr class="">
            <td data-label="object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e68 ">Job Position Pay Grade</td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e71 ">Matches a job position with a pay grade.</td>

            <td data-label="examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e74 ">-</td>

          </tr>
          <tr class="">
            <td data-label="object" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e68 ">Competency</td>

            <td data-label="description" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e71 ">A skill, subject matter expertise, or behavior required for a job or
              role.</td>

            <td data-label="examples" class="slds-cell-wrap" style="vertical-align:top;" headers="d39532e74 ">
              <ul>
                <li>Network Security</li>

                <li>Problem Solving</li>

                <li>Prompt Engineering</li>

              </ul>
            </td>

          </tr>
        </tbody>
      </table>

Review the Talent Recruitment Management data model and the fields on the objects in the data model. Create custom objects or fields to capture additional information.

Work with your HR team to gather the details for the occupation groups, occupations, and positions in your organization. Import the data in bulk by using Data Loader.

#### See Also

- [_Developer Guide_: Talent Recruitment Management Data Model](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/%EF%BB%BFpsc_data_model_talent_recruitment_management.htm)
- [_Developer Guide_: Public Sector Solutions Standard Objects](https://developer.salesforce.com/docs/atlas.en-us.psc_api.meta/psc_api/api_psc_overview.htm)
- [Salesforce Data Loader](https://help.salesforce.com/s/articleView?id=xcloud.data_loader_about.htm&type=5&language=en_US)