---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 8839b97cf6b38647f5a341c6a01673c215e48c55d5c62725018b07ab89f453e6
title: Resources
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries/edu-cloud-dev-guide/guides/education-cloud-api/edu-cloud-apis-resources.md
canonical_url: https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/edu-cloud-apis-resources.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 104f74a47aef6ce0add74e7808b9fa0e998b1ff291024808f68b19196b1b6d98
products:
  - Education
---

# Resources

Learn more about the available resources of Education Cloud Business API.

- **[Benefit Assignment (POST)](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/resources/connect-resources-mentoring-benefit-assignment.md)**

  Add the provider’s contact ID to the benefit assignment record. Create Party-Role Relationship (PRR) and Contact Contact Relationship (CCR) records if the records aren’t already present.

- **[Course Offering (POST)](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/resources/connect-resources-course-offering.md)**

  Create course offerings and their associated course offering schedules in bulk. Use this API to create course schedules that specify when courses are offered, helping students plan their registrations without conflicts.

- **[Course Offering Schedules (POST)](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/resources/connect-resources-course-schedule-modify.md)**

  Add or modify course offering schedules to the course offering. This resource is used to modify the schedules of an existing course offering by adding new schedules or updating the existing schedules.

- **[Hold Definition (POST)](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/resources/connect-resources-hold-definitions.md)**

  Create a hold definition with hold reasons and a resolution plan.

- **[Learning Equivalency (GET, POST)](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/resources/connect-resources-learning-equivalency.md)**

  Retrieves and creates a learning equivalency record along with its source and target learning mappings.

- **[Learning Equivalency ID (GET, PUT)](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/resources/connect-resources-learning-equivalency-id.md)**

  Returns a single learning equivalency by its ID. Updates an existing learning equivalency record by its ID, including its source and target learning mappings. The learning equivalency must be in a non-active and non-published state to be updated.

- **[Learner Restriction Violation (GET, POST)](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/resources/connect-resources-restriction-violation.md)**

  Retrieve and apply a new restriction (hold) to a learner by their contact ID.

- **[Learnings Graph (POST, PATCH)](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/resources/connect-resources-learning-graph.md)**

  Create a learning graph to include details of learnings, achievements, and their associations. Additionally, update the fields in the learning graph.

- **[Learnings Graph (GET)](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/resources/connect-resources-getlearnings.md)**

  Get details about a learning course or program, achievements, and their associations.

- **[Student Academic Charges (GET)](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/resources/connect-resources-student-academic-charges.md)**

  Returns a student's academic charges for an academic interval.

- **[Student Academic Invoices (GET)](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/resources/connect-resources-student-academic-invoices.md)**

  Returns a student's academic invoices, optionally filtered by settlement status.

- **[Student Financial Summary (GET)](https://developer.salesforce.com/docs/industries/edu-cloud-dev-guide/guide/resources/connect-resources-student-financial-summary.md)**

  Returns a student's financial summary for an academic interval.
