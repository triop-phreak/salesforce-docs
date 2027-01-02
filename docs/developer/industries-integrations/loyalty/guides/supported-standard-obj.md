---
schema_version: "1"
llms_txt: https://docs.salesforce.com/developer/llms.txt
id: 1efd607c056c4604db749658bc77329d7968752fd8a6db76012ee9aedf30c049
title: Supported Standard Objects for POS Integration Kit User
collection: developer
version: current
locale: en-us
portal_url: https://docs.salesforce.com/developer/current/en-us/industries-integrations/loyalty/guides/supported-standard-obj.md
canonical_url: https://developer.salesforce.com/docs/industries/loyalty/guide/supported-standard-obj.html
source_site: developer.salesforce.com
content_type: documentation
content_hash: 27d266cfaf68543b51bdc809e0242723c80fa5d50eb5975b9a4cfd8e34652af7
products:
  - Loyalty Management
---
# Supported Standard Objects for POS Integration Kit User

To [set up a POS Integration Kit profile](https://developer.salesforce.com/docs/industries/loyalty/guide/prep-install-unlocked-package.md#create-a-pos-integration-kit-user-profile), enable permissions for these standard objects based on your requirements.

| Standard Object                  | Read | Create | Edit |
| -------------------------------- | ---- | ------ | ---- |
| Accounts                         | Yes  | Yes    | Yes  |
| Contacts                         | Yes  | Yes    | Yes  |
| Game Definitions                 | Yes  | Yes    | Yes  |
| Game Participants                | Yes  | Yes    | Yes  |
| Game Participant Rewards         | Yes  | Yes    | Yes  |
| Game Rewards                     | Yes  | Yes    | Yes  |
| Journal SubTypes                 | Yes  | No     | No   |
| Journal Types                    | Yes  | No     | No   |
| Loyalty Ledgers                  | Yes  | Yes    | Yes  |
| Loyalty Member Currency          | Yes  | Yes    | Yes  |
| Loyalty Member Tiers             | Yes  | Yes    | Yes  |
| Loyalty Programs                 | Yes  | Yes    | Yes  |
| Loyalty Program Badges           | Yes  | Yes    | Yes  |
| Loyalty Program Currencies       | Yes  | Yes    | Yes  |
| Loyalty Program Members          | Yes  | Yes    | Yes  |
| Loyalty Program Member Badges    | Yes  | Yes    | Yes  |
| Loyalty Program Member Promotion | Yes  | No     | No   |
| Loyalty Program Processes        | Yes  | No     | No   |
| Loyalty Tiers                    | Yes  | No     | No   |
| Loyalty Tier Groups              | Yes  | No     | No   |
| Product Category Products        | Yes  | No     | No   |
| Promotions                       | Yes  | No     | No   |
| Promotion Limits                 | Yes  | Yes    | Yes  |
| Promotion Limit Usages           | Yes  | Yes    | Yes  |
| Promotion Party Usages           | Yes  | Yes    | Yes  |
| Promotion Party Usage Details    | Yes  | Yes    | Yes  |
| Transaction Journals             | Yes  | Yes    | Yes  |
| Vouchers                         | Yes  | Yes    | Yes  |
| Voucher Definitions              | Yes  | No     | No   |

Additionally, you can enable broader access permissions such as View All Records, Modify All Records, and View All Fields for certain objects as per your needs.

- **View All Records:** Allows users to view all records of a specific object, overriding sharing settings. This is typically assigned to roles such as Loyalty Program Managers and Customer Support Agents who require comprehensive visibility of the object to perform their duties effectively.​
- **Modify All Records:** Allows users to read, edit, and delete all records within an object, overriding sharing rules. This permission is best suited for System Administrators who are responsible for maintaining data integrity and managing records across the organization.​
- **View All Fields:** Enables access to all fields of a record, including those restricted by field-level security. This is beneficial for roles such as Business Analysts and Developers who need complete data access for analysis and customization purposes.​
