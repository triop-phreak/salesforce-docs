---
schema_version: "1"
llms_txt: https://docs.salesforce.com/admin/llms.txt
id: b9489cf7b68956b89ab7fb8b69311e2dd8ae398f18ce4473f7ad9782c550831f
title: Model Your Academic Calendar
collection: admin
version: current
locale: en-us
portal_url: https://docs.salesforce.com/admin/current/en-us/sfdo/264-0-0/eda_model_academic_calendar.md
canonical_url: https://help.salesforce.com/s/articleView?id=sfdo.eda_model_academic_calendar.htm&release=264.0.0&type=5
source_site: help.salesforce.com
content_type: documentation
content_hash: 19127c9653ce30654f71c19f49c61c4b22f26c3202f3b3dd5527691a9b3f986e
description: Use the Term object to define and segment your institution's academic year.
products:
  - Education
release: "264"
---
# Model Your Academic Calendar

Use the Term object to define and segment your institution's academic year.

- **[Model Your Academic Calendar](https://help.salesforce.com/s/articleView?id=sfdo.eda_model_academic_calendar.htm&release=264.0.0&type=5)**  
    Similar to how you create an account hierarchy to model your institutional structure, you create a hierarchy of Term records to model the academic year. A Term record represents some period of instruction, including the start and end dates. It can represent all or part of a school year, such as a semester or quarter, a specific quarter of a semester, a mini-term, and so on.

## Model Your Academic Calendar

Similar to how you create an account hierarchy to model your institutional structure, you create a hierarchy of Term records to model the academic year. A Term record represents some period of instruction, including the start and end dates. It can represent all or part of a school year, such as a semester or quarter, a specific quarter of a semester, a mini-term, and so on.

Here's an example of Term records for Daisy Bates Academy, which follows the semester system uniformly.

    
| Term Name | Type | Parent Term | Grading Period Sequence | Account |
| --- | --- | --- | --- | --- |
| 2020-2021 School Year | School Year | None | None | Daisy Bates Academy |
| 2020-2021 Fall | Semester | 2020-2021 School Year | 1 | Daisy Bates Academy |
| 2020-2021 Spring | Semester | 2020-2021 School Year | 2 | Daisy Bates Academy |
| 2020-2021 Summer | Semester | 2020-2021 School Year | 3 | Daisy Bates Academy |
| 2020-2021 Summer Session A | Part of Term | 2020-2021 Summer Session | 1 | Daisy Bates Academy |
| 2020-2021 Summer Session B | Part of Term | 2020-2021 Summer Session | 2 | Daisy Bates Academy |

A Grading Period Sequence field on the Term record lets you track when a Term occurs relative to other Terms that are under the same parent Term. In our example with summer session Terms A and B, you can use 1 and 2, respectively, to track their order.

![Corresponding diagram of information](https://sf-zdocs-cdn-prod.zoominsoftware.com/tdta-sfdo-education_data_architecture-264-0-0-production-enus/87a09ab1-83dc-4513-ad5d-b62fac16fcd1/resources-product/images/edu_model_term.png)

Notice that a Term is always defined in relation to an Account—the entity that administers that chunk of the schedule, so to speak. If the entire institution follows the same instructional periods, it's simple: relate all Term records to the Account that represents the institution. If some departments follow different instructional periods, then things get more complicated.

But Terms are designed to be flexible, so complicated isn't a problem for the EDA data model.

- At Connected University, the School of Law and the School of Business follow different schedules, so they design two separate hierarchies. All of the Term records in one set are related to the School of Law's Account record, and all of the ones in the other set are related to the School of Business' Account record.
- Connected University offers virtual programs in addition to in-person instruction. Virtual programs follow nontraditional intake cycles, accommodating enrollment every six to eight weeks. Term intervals can be as short as you need them to be.
- At Daisy Bates Academy, a special immersion program runs for an extended period and overlaps with the regular Term that non-immersion students follow. It's fine to have Terms with overlapping dates.