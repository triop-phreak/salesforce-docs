---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: 304d15957f70562ecab6219b3e085dd3722ec14b6dd1c68292dd523fb25dee1f
title: Credential
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_credential.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_credential.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 8a8f14f56abe80cdb562d19db2067c1521560bd8db5ed430898c2cdfc1cba58f
description: Track student achievements, such as badges, certifications, or licenses.
products:
  - Education
release: "264"
---
# Credential

Track student achievements, such as badges, certifications, or licenses.

- **[Sample Uses for Credential](https://help.salesforce.com/s/articleView?id=sfdo.eda_credential.htm&release=264.0.0&type=5)**  
    Students can earn achievements, beyond just completing a set of courses, that help give a fuller picture of their education. You can use the Credential object to define the various achievements that learners earn.
- **[Credential Record Types](https://help.salesforce.com/s/articleView?id=sfdo.eda_credential.htm&release=264.0.0&type=5)**  
    Credential represents an industry or organizational achievement. These record types come preconfigured.
- **[Keep Up with Credential Updates](https://help.salesforce.com/s/articleView?id=sfdo.eda_credential.htm&release=264.0.0&type=5)**  
    Consider these updates, depending on which version of Education Data Architecture you originally installed.
- **[Create a Credential Record](https://help.salesforce.com/s/articleView?id=sfdo.eda_credential.htm&release=264.0.0&type=5)**  
    Capture students’ achievements by creating Credential records.

## Sample Uses for Credential

Students can earn achievements, beyond just completing a set of courses, that help give a fuller picture of their education. You can use the Credential object to define the various achievements that learners earn.

- University–Define badges and certifications that your institution offers or would like to track for your students such as professional certifications related to a student's program.
- K-12–Define awards and certifications from extracurricular activities for letters of recommendation or for scholarship applications.

## Credential Record Types

Credential represents an industry or organizational achievement. These record types come preconfigured.

- Badge—A symbol of achievement.
- Certification—A non-credit certification that indicates that the learner has met specified requirements.
- License—A credential indicating a person is licensed for certain activities.

## Keep Up with Credential Updates

Consider these updates, depending on which version of Education Data Architecture you originally installed.

 
| If Installed Before Version | Configuration Task |
| --- | --- |
| 1.118 | Add the Credential related list to the appropriate Account page layouts. Learn about updating page layouts in [Display a New Custom Object After a Product Release](https://help.salesforce.com/s/articleview?id=sfdo.eda_display_cust_obj_post_rel.htm). |

## Create a Credential Record

Capture students’ achievements by creating Credential records.

1. If the Contact record has a Credential related list, click New. If not, from the App Launcher, find and select **Credential**, and click **New**.
2. Select a record type and click **Next**.
3. Enter all relevant details.
4. Click **Save**. Or click **Save & New** to create another Credential record.