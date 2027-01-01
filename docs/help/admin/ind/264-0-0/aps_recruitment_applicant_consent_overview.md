---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: bd6c8a6f6c7b57eb063781e71ac1d0ed7a10eb6107c71becc7881e91d35dd342
title: Applicant Consent and Communication Preferences
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/ind/264-0-0/aps_recruitment_applicant_consent_overview.md
canonical_url: https://help.salesforce.com/s/articleView?id=ind.aps_recruitment_applicant_consent_overview.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: e9d07fe05ce090b62bd0b5d9a38d1ab387994a60b9de8878f2f3b8fa05b44e9a
description: Collect consent from job applicants to include them in recruitment campaigns and coordinate future outreach to candidates in your talent pool.
products:
  - Public Sector
release: "264"
---
# Applicant Consent and Communication Preferences

Collect consent from job applicants to include them in recruitment campaigns and coordinate future outreach to candidates in your talent pool.

Applicants can provide their consent at two points in the recruitment journey:

Profile creation

When applicants create or update their profile on the career site, they indicate whether they want to receive recruitment-related communications.

Application intake

When applicants submit a job application, they confirm their consent as part of the intake form.

## Consent Records

When you enable Talent Recruitment Management, Salesforce creates the records that support consent management for applicant communications. These records integrate with Marketing Cloud Next, enabling recruiters to segment candidates.

 
| Object | Purpose |
| --- | --- |
| Communication Subscription Consent | Stores the applicant's consent status and preferences |
| Contact Point Email | Stores the applicant's email address for communications |
| Communication Subscription | Defines the subscription type (for example, Recruitment Email Subscription) |
| Communication Subscription Channel Type | Links the subscription to a communication channel |
| Engagement Channel Type | Defines the medium that's used to engage with applicants |

#### See Also

- [Configure Applicant Consent for Recruitment Campaigns](https://help.salesforce.com/s/articleView?id=ind.aps_recruitment_applicant_consent_setup.htm&release=264.0.0&type=5 "Enable applicants to provide consent through the career site.")