---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 435b9ccf1b14e5ce527e09d117b47cf56ce61fd4848c6752e0e6424ba2b23b2c
title: Increase Financial Aid Transparency with New Lightning Web Components
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/release-notes/262-0-0/rn_edu_financial_aid_insights.md
canonical_url: https://help.salesforce.com/s/articleView?id=release-notes.rn_edu_financial_aid_insights.htm&release=262.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 7fc80d4d1698c386fd0f74fea62f4ac83846183fb6c99470e921d3d01b3e1386
description: Meet the growing demand for transparency in financial aid information by providing a streamlined, self-service experience for prospective students, applicants, and current students. The new financial aid Lightning web components enable you to build a comprehensive financial aid portal.
products:
  - Cross Cloud
release: "262"
---
# Increase Financial Aid Transparency with New Lightning Web Components

Meet the growing demand for transparency in financial aid information by providing a streamlined, self-service experience for prospective students, applicants, and current students. The new financial aid Lightning web components enable you to build a comprehensive financial aid portal.

**Where:** This change applies to Lightning Experience in Enterprise, Performance, Unlimited, and Developer editions where the Education Cloud license and the applicable Agentforce add-on license are enabled.

**When:** The financial aid insights Lightning web components are generally available starting in August 2026.

**Who:** Users with the Education Cloud Full Access permission set can configure the financial aid insights Lightning web components. Additionally, logged-in student users can use the components.

**How:** In Data 360, populate the financial aid DMOs with institutional data. Then, add one or more of these components to your Experience Cloud site:

- **Financial Aid Year Filter:** Allow users to filter their overall financial aid page view by a specific Aid Year. This is a required component that must be present on the page to use other financial aid components. It acts as a data provider, fetching and distributing data to the other components based on the award year the advisor selects.
- **Financial Aid Highlights:** Provide a summary of a student's financial aid status by displaying a header that contains key financial aid fields.
- **Financial Aid Overview**: Show the total cost of attendance, total aid, and cost breakdown for a student.
- **Financial Aid Checklist:** Show a list of the tasks and outstanding documents that a learner must complete to receive financial aid.
- **Financial Aid Awards:** Show information about awards that are part of a financial aid package
- **Financial Aid Disbursements:** Show information about funds that have been paid or are scheduled to be released to a student's account as part of their financial aid package
- **Financial Aid Applications:** Show a student's financial aid applications and their verification statuses.
- **Financial Aid Notifications:** Show notifications about items affecting the financial aid package.

#### See Also

- [_Salesforce Help_: Set Up Data 360 for Education: Financial Aid (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_data_360_for_education_financial_aid.htm&language=en_US)
- [_Salesforce Help_: Set Up Your Portal for Financial Aid Insights (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_your_portal_for_financial_aid_insights.htm&language=en_US)
- [_Salesforce Help_: Set Up the Person Account Record Page for Financial Aid Insights (can be outdated or unavailable during release preview)](https://help.salesforce.com/s/articleView?id=sfdo.ec_set_up_the_person_account_record_page_for_financial_aid_insights.htm&language=en_US)